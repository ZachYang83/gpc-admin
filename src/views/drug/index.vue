<template>
  <div class="app-container">
    <!-- 搜索栏 -->
    <div class="filter-bar">
      <el-input
        v-model="queryParams.keyword"
        placeholder="通用名 / 企业简称 / 批准文号 / 生产单位"
        clearable
        style="width: 280px"
        @keyup.enter.native="handleQuery"
      />
      <el-select v-model="queryParams.marketStatus" placeholder="上市状态" clearable style="width: 130px">
        <el-option v-for="o in marketStatusOpts" :key="o" :label="o" :value="o" />
      </el-select>
      <el-select v-model="queryParams.medicalInsuranceCategory" placeholder="医保类别" clearable style="width: 130px">
        <el-option v-for="o in insuranceOpts" :key="o" :label="o" :value="o" />
      </el-select>
      <el-select v-model="queryParams.nationalEssentialDrug" placeholder="国家基药" clearable style="width: 120px">
        <el-option label="是" value="是" />
        <el-option label="否" value="否" />
      </el-select>
      <el-select v-model="queryParams.productCategory" placeholder="产品大类" clearable style="width: 140px">
        <el-option v-for="o in categoryOpts" :key="o" :label="o" :value="o" />
      </el-select>
      <el-button type="primary" icon="el-icon-search" @click="handleQuery">查询</el-button>
      <el-button icon="el-icon-refresh" @click="resetQuery">重置</el-button>
      <el-button type="success" icon="el-icon-plus" @click="handleAdd">新增药品</el-button>
    </div>

    <!-- 列表 -->
    <el-card shadow="never">
      <el-table ref="table" v-loading="loading" :data="list" border stripe :height="tableHeight">
        <el-table-column type="index" label="#" width="50" align="center" />
        <el-table-column prop="genericName" label="通用名" min-width="160" show-overflow-tooltip />
        <el-table-column prop="tradeName" label="商品名" min-width="110" show-overflow-tooltip />
        <el-table-column prop="approvalNumber" label="批准文号" min-width="150" show-overflow-tooltip />
        <el-table-column prop="manufacturerName" label="生产单位名称" min-width="180" show-overflow-tooltip />
        <el-table-column label="上市状态" width="100" align="center">
          <template slot-scope="{ row }">
            <el-tag :type="statusTagType(row.marketStatus)" size="mini">{{ row.marketStatus || '—' }}</el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="medicalInsuranceCategory" label="医保类别" width="100" align="center" />
        <el-table-column prop="nationalEssentialDrug" label="国家基药" width="90" align="center" />
        <el-table-column prop="productCategory" label="产品大类" width="100" align="center" />
        <el-table-column prop="drugRegistrationClass" label="注册分类" min-width="120" show-overflow-tooltip />
        <el-table-column label="操作" width="150" align="center" fixed="right">
          <template slot-scope="{ row }">
            <el-button type="text" @click="handleEdit(row)">编辑</el-button>
            <el-button type="text" class="danger" @click="handleDelete(row)">删除</el-button>
          </template>
        </el-table-column>
      </el-table>

      <div class="pagination-wrap">
        <el-pagination
          background
          :current-page="queryParams.pageNum"
          :page-size="queryParams.pageSize"
          :page-sizes="[10, 15, 20, 50]"
          :total="total"
          layout="total, sizes, prev, pager, next, jumper"
          @size-change="handleSizeChange"
          @current-change="handlePageChange"
        />
      </div>
    </el-card>

    <!-- 新增 / 编辑 -->
    <el-dialog :title="dialogType === 'add' ? '新增药品' : '编辑药品'" :visible.sync="dialogVisible" width="820px" @closed="resetForm">
      <el-form ref="form" :model="form" :rules="rules" label-width="120px">
        <el-row :gutter="16">
          <el-col :span="12">
            <el-form-item label="产品ID">
              <el-input v-model="form.productId" disabled placeholder="系统自动生成" />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="通用名" prop="genericName">
              <el-input v-model="form.genericName" />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="商品名"><el-input v-model="form.tradeName" /></el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="产品大类">
              <el-select v-model="form.productCategory" placeholder="请选择" clearable style="width: 100%">
                <el-option v-for="o in categoryOpts" :key="o" :label="o" :value="o" />
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="上市状态">
              <el-select v-model="form.marketStatus" placeholder="请选择" clearable style="width: 100%">
                <el-option v-for="o in marketStatusOpts" :key="o" :label="o" :value="o" />
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="医保类别">
              <el-select v-model="form.medicalInsuranceCategory" placeholder="请选择" clearable style="width: 100%">
                <el-option v-for="o in insuranceOpts" :key="o" :label="o" :value="o" />
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="国家基药">
              <el-select v-model="form.nationalEssentialDrug" placeholder="请选择" clearable style="width: 100%">
                <el-option label="是" value="是" />
                <el-option label="否" value="否" />
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="药品注册分类" prop="drugRegistrationClass">
              <el-input v-model="form.drugRegistrationClass" />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="批准文号"><el-input v-model="form.approvalNumber" /></el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="规格"><el-input v-model="form.specification" /></el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="剂型"><el-input v-model="form.dosageForm" /></el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="生产单位名称"><el-input v-model="form.manufacturerName" /></el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="生产单位信用代码"><el-input v-model="form.manufacturerCreditCode" /></el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="许可持有人"><el-input v-model="form.holderName" /></el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="持有人信用代码"><el-input v-model="form.holderCreditCode" /></el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="治疗大类"><el-input v-model="form.therapyCategoryL1" /></el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="治疗中类"><el-input v-model="form.therapyCategoryL2" /></el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="治疗小类"><el-input v-model="form.therapyCategoryL3" /></el-form-item>
          </el-col>
          <el-col :span="24">
            <el-form-item label="成分"><el-input v-model="form.ingredients" type="textarea" :rows="2" /></el-form-item>
          </el-col>
          <el-col :span="24">
            <el-form-item label="进口成分"><el-input v-model="form.importedIngredients" type="textarea" :rows="2" /></el-form-item>
          </el-col>
          <el-col :span="24">
            <el-form-item label="适应症/主治"><el-input v-model="form.indications" type="textarea" :rows="2" /></el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="道地药材"><el-input v-model="form.tcmAuthenticHerb" /></el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="中药保护等级"><el-input v-model="form.tcmProtectionLevel" /></el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="靶点"><el-input v-model="form.chemicalDrugTarget" /></el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="一致性评价"><el-input v-model="form.consistencyEvaluationStatus" /></el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="给药途径"><el-input v-model="form.biologicRoute" /></el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="专利到期">
              <el-date-picker v-model="form.patentExpireDate" type="date" value-format="yyyy-MM-dd" placeholder="选择日期" style="width: 100%" />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="专利名称"><el-input v-model="form.patentNames" /></el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="专利号"><el-input v-model="form.patentNumbers" /></el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="2021销量(万)"><el-input-number v-model="form.sales2021" :controls="false" style="width: 100%" /></el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="2022销量(万)"><el-input-number v-model="form.sales2022" :controls="false" style="width: 100%" /></el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="2023销量(万)"><el-input-number v-model="form.sales2023" :controls="false" style="width: 100%" /></el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="2024销量(万)"><el-input-number v-model="form.sales2024" :controls="false" style="width: 100%" /></el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="2025销量(万)"><el-input-number v-model="form.sales2025" :controls="false" style="width: 100%" /></el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="产品照片(文件名)"><el-input v-model="form.productImage" /></el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="填报人"><el-input v-model="form.reporter" /></el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="填报日期">
              <el-date-picker v-model="form.reportDate" type="date" value-format="yyyy-MM-dd" placeholder="选择日期" style="width: 100%" />
            </el-form-item>
          </el-col>
          <el-col :span="24">
            <el-form-item label="核心优势"><el-input v-model="form.coreAdvantages" type="textarea" :rows="2" /></el-form-item>
          </el-col>
        </el-row>
      </el-form>
      <div slot="footer">
        <el-button @click="dialogVisible = false">取 消</el-button>
        <el-button type="primary" :loading="submitting" @click="submitForm">确 定</el-button>
      </div>
    </el-dialog>
  </div>
</template>

<script>
import { getDrugPage, addDrug, updateDrug, deleteDrug } from '@/api/drug'
import tableHeightMixin from '@/mixin/tableHeight'

function defaultForm() {
  return {
    id: undefined,
    productId: undefined,
    genericName: '',
    tradeName: '',
    productCategory: '',
    approvalNumber: '',
    marketStatus: '',
    specification: '',
    dosageForm: '',
    manufacturerName: '',
    manufacturerCreditCode: '',
    medicalInsuranceCategory: '',
    nationalEssentialDrug: '',
    therapyCategoryL1: '',
    therapyCategoryL2: '',
    therapyCategoryL3: '',
    drugRegistrationClass: '',
    ingredients: '',
    importedIngredients: '',
    indications: '',
    tcmAuthenticHerb: '',
    tcmProtectionLevel: '',
    chemicalDrugTarget: '',
    consistencyEvaluationStatus: '',
    biologicRoute: '',
    patentNames: '',
    patentNumbers: '',
    patentExpireDate: null,
    sales2021: undefined,
    sales2022: undefined,
    sales2023: undefined,
    sales2024: undefined,
    sales2025: undefined,
    productImage: '',
    coreAdvantages: '',
    reporter: '',
    reportDate: null
  }
}

export default {
  name: 'Drug',
  mixins: [tableHeightMixin],
  data() {
    return {
      loading: false,
      submitting: false,
      list: [],
      total: 0,
      queryParams: {
        pageNum: 1,
        pageSize: 10,
        keyword: '',
        marketStatus: '',
        medicalInsuranceCategory: '',
        nationalEssentialDrug: '',
        productCategory: ''
      },
      marketStatusOpts: ['在产', '停产', '注销', '申报中'],
      insuranceOpts: ['甲类', '乙类', '丙类', '非医保'],
      categoryOpts: ['化学药', '中药', '生物制品', '化学药品', '中成药'],
      dialogVisible: false,
      dialogType: 'add',
      form: defaultForm(),
      rules: {
        genericName: [{ required: true, message: '请输入通用名', trigger: 'blur' }],
        drugRegistrationClass: [{ required: true, message: '请输入药品注册分类', trigger: 'blur' }]
      }
    }
  },
  created() {
    this.fetchList()
  },
  methods: {
    async fetchList() {
      this.loading = true
      try {
        const res = await getDrugPage(this.queryParams)
        this.list = res.records || []
        this.total = res.total || 0
      } catch (e) {
        this.list = []
        this.total = 0
      } finally {
        this.loading = false
      }
    },
    handleQuery() {
      this.queryParams.pageNum = 1
      this.fetchList()
    },
    resetQuery() {
      this.queryParams = {
        pageNum: 1,
        pageSize: this.queryParams.pageSize,
        keyword: '',
        marketStatus: '',
        medicalInsuranceCategory: '',
        nationalEssentialDrug: '',
        productCategory: ''
      }
      this.fetchList()
    },
    handleSizeChange(size) {
      this.queryParams.pageSize = size
      this.queryParams.pageNum = 1
      this.fetchList()
    },
    handlePageChange(page) {
      this.queryParams.pageNum = page
      this.fetchList()
    },
    handleAdd() {
      this.dialogType = 'add'
      this.form = defaultForm()
      this.dialogVisible = true
    },
    handleEdit(row) {
      this.dialogType = 'edit'
      this.form = Object.assign(defaultForm(), row)
      this.dialogVisible = true
    },
    submitForm() {
      // 字符串字段去首尾空格：全空格变空串会被必填校验拦截，也避免把纯空格存入库
      Object.keys(this.form).forEach(k => {
        if (typeof this.form[k] === 'string') this.form[k] = this.form[k].trim()
      })
      this.$refs.form.validate(valid => {
        if (!valid) return
        this.submitting = true
        const action = this.dialogType === 'add' ? addDrug(this.form) : updateDrug(this.form)
        action
          .then(() => {
            this.$message.success(this.dialogType === 'add' ? '新增成功' : '修改成功')
            this.dialogVisible = false
            this.fetchList()
          })
          .catch(() => {})
          .finally(() => {
            this.submitting = false
          })
      })
    },
    handleDelete(row) {
      this.$confirm(`确认删除药品「${row.genericName}」吗？`, '提示', { type: 'warning' })
        .then(() => deleteDrug(row.id))
        .then(() => {
          this.$message.success('删除成功')
          this.fetchList()
        })
        .catch(() => {})
    },
    resetForm() {
      this.$refs.form && this.$refs.form.clearValidate()
    },
    statusTagType(s) {
      if (s === '在产') return 'success'
      if (s === '停产' || s === '注销') return 'danger'
      return 'warning'
    }
  }
}
</script>

<style lang="scss" scoped>
.danger {
  color: #f56c6c;
}
</style>
