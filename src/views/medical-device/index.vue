<template>
  <div class="app-container">
    <!-- 搜索栏 -->
    <div class="filter-bar">
      <el-input
        v-model="queryParams.keyword"
        placeholder="产品名称 / 型号 / 注册证号 / 持有人 / 生产单位"
        clearable
        style="width: 300px"
        @keyup.enter="handleQuery"
      />
      <el-select v-model="queryParams.productCategory" placeholder="产品大类" clearable filterable allow-create default-first-option style="width: 140px">
        <el-option v-for="o in categoryOpts" :key="o" :label="o" :value="o" />
      </el-select>
      <el-select v-model="queryParams.deviceManagementClass" placeholder="管理类别" clearable style="width: 120px">
        <el-option v-for="o in managementClassOpts" :key="o" :label="o" :value="o" />
      </el-select>
      <el-select v-model="queryParams.medicalInsuranceCategory" placeholder="医保类别" clearable style="width: 120px">
        <el-option v-for="o in insuranceOpts" :key="o" :label="o" :value="o" />
      </el-select>
      <el-select v-model="queryParams.marketStatus" placeholder="上市状态" clearable style="width: 120px">
        <el-option v-for="o in marketStatusOpts" :key="o" :label="o" :value="o" />
      </el-select>
      <el-button type="primary"><el-icon><Search /></el-icon><span>查询</span></el-button>
      <el-button><el-icon><Refresh /></el-icon><span>重置</span></el-button>
      <el-button type="success"><el-icon><Plus /></el-icon><span>新增医疗器械</span></el-button>
    </div>

    <!-- 列表 -->
    <el-card shadow="never">
      <el-table ref="table" v-loading="loading" :data="list" border stripe :height="tableHeight">
        <el-table-column type="index" label="#" width="50" align="center" />
        <el-table-column prop="productName" label="产品名称" min-width="180" show-overflow-tooltip />
        <el-table-column prop="modelSpecification" label="型号/规格" min-width="130" show-overflow-tooltip />
        <el-table-column prop="registrationCertificateNo" label="注册证号" min-width="140" show-overflow-tooltip />
        <el-table-column prop="manufacturerName" label="生产单位" min-width="170" show-overflow-tooltip />
        <el-table-column label="上市状态" width="100" align="center">
          <template #default="{ row }">
            <el-tag :type="statusTagType(row.marketStatus)" effect="light" size="small">{{ row.marketStatus || '—' }}</el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="deviceManagementClass" label="管理类别" width="100" align="center" />
        <el-table-column prop="medicalInsuranceCategory" label="医保类别" width="100" align="center" />
        <el-table-column label="操作" width="180" align="center" fixed="right">
          <template #default="{ row }">
            <el-button link type="primary" @click="handleView(row)">查看</el-button>
            <el-button link type="primary" @click="handleEdit(row)">编辑</el-button>
            <el-button link type="danger" @click="handleDelete(row)">删除</el-button>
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
    <el-dialog :title="dialogType === 'view' ? '查看医疗器械' : dialogType === 'edit' ? '编辑医疗器械' : '新增医疗器械'" v-model="dialogVisible" width="820px" @closed="resetForm">
      <el-form ref="form" :model="form" :rules="rules" :disabled="dialogType === 'view'" label-width="130px">
        <el-row :gutter="16">
          <el-col :span="12"><el-form-item label="产品ID"><el-input v-model="form.productId" disabled placeholder="系统自动生成" /></el-form-item></el-col>
          <el-col :span="12"><el-form-item label="产品名称" prop="productName"><el-input v-model="form.productName" /></el-form-item></el-col>
          <el-col :span="12">
            <el-form-item label="产品大类">
              <el-select v-model="form.productCategory" placeholder="请选择/输入" clearable filterable allow-create default-first-option style="width: 100%">
                <el-option v-for="o in categoryOpts" :key="o" :label="o" :value="o" />
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="12"><el-form-item label="型号/规格" prop="modelSpecification"><el-input v-model="form.modelSpecification" /></el-form-item></el-col>
          <el-col :span="12"><el-form-item label="注册证号" prop="registrationCertificateNo"><el-input v-model="form.registrationCertificateNo" /></el-form-item></el-col>
          <el-col :span="12">
            <el-form-item label="管理类别">
              <el-select v-model="form.deviceManagementClass" placeholder="请选择" clearable style="width: 100%">
                <el-option v-for="o in managementClassOpts" :key="o" :label="o" :value="o" />
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="12"><el-form-item label="分类(子目录)"><el-input v-model="form.deviceSubcategory" /></el-form-item></el-col>
          <el-col :span="12"><el-form-item label="一级产品类别"><el-input v-model="form.productCategoryL1" /></el-form-item></el-col>
          <el-col :span="12"><el-form-item label="二级产品类别"><el-input v-model="form.productCategoryL2" /></el-form-item></el-col>
          <el-col :span="12"><el-form-item label="许可持有人"><el-input v-model="form.holderName" /></el-form-item></el-col>
          <el-col :span="12"><el-form-item label="持有人信用代码"><el-input v-model="form.holderCreditCode" /></el-form-item></el-col>
          <el-col :span="12"><el-form-item label="生产单位名称"><el-input v-model="form.manufacturerName" /></el-form-item></el-col>
          <el-col :span="12"><el-form-item label="生产单位信用代码"><el-input v-model="form.manufacturerCreditCode" /></el-form-item></el-col>
          <el-col :span="12">
            <el-form-item label="上市状态">
              <el-select v-model="form.marketStatus" placeholder="请选择" clearable filterable allow-create default-first-option style="width: 100%">
                <el-option v-for="o in marketStatusOpts" :key="o" :label="o" :value="o" />
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="医保类别">
              <el-select v-model="form.medicalInsuranceCategory" placeholder="请选择" clearable filterable allow-create default-first-option style="width: 100%">
                <el-option v-for="o in insuranceOpts" :key="o" :label="o" :value="o" />
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="24"><el-form-item label="适用疾病/症状"><el-input v-model="form.applicableDiseases" type="textarea" :rows="2" /></el-form-item></el-col>
          <el-col :span="24"><el-form-item label="功能关键词"><el-input v-model="form.functionKeywords" type="textarea" :rows="2" /></el-form-item></el-col>
          <el-col :span="24"><el-form-item label="适用科室"><el-input v-model="form.applicableDepartments" type="textarea" :rows="2" /></el-form-item></el-col>
          <el-col :span="24"><el-form-item label="主要材料/成分"><el-input v-model="form.mainMaterials" type="textarea" :rows="2" /></el-form-item></el-col>
          <el-col :span="12"><el-form-item label="专利名称"><el-input v-model="form.patentNames" /></el-form-item></el-col>
          <el-col :span="12"><el-form-item label="专利号"><el-input v-model="form.patentNumbers" /></el-form-item></el-col>
          <el-col :span="8"><el-form-item label="2021销量(万)"><el-input-number v-model="form.sales2021" :controls="false" style="width: 100%" /></el-form-item></el-col>
          <el-col :span="8"><el-form-item label="2022销量(万)"><el-input-number v-model="form.sales2022" :controls="false" style="width: 100%" /></el-form-item></el-col>
          <el-col :span="8"><el-form-item label="2023销量(万)"><el-input-number v-model="form.sales2023" :controls="false" style="width: 100%" /></el-form-item></el-col>
          <el-col :span="8"><el-form-item label="2024销量(万)"><el-input-number v-model="form.sales2024" :controls="false" style="width: 100%" /></el-form-item></el-col>
          <el-col :span="8"><el-form-item label="2025销量(万)"><el-input-number v-model="form.sales2025" :controls="false" style="width: 100%" /></el-form-item></el-col>
          <el-col :span="12">
            <el-form-item label="专利到期">
              <el-date-picker v-model="form.patentExpireDate" type="date" value-format="YYYY-MM-DD" placeholder="选择日期" style="width: 100%" />
            </el-form-item>
          </el-col>
          <el-col :span="12"><el-form-item label="产品照片(文件名)"><el-input v-model="form.productImage" /></el-form-item></el-col>
          <el-col :span="12"><el-form-item label="填报人"><el-input v-model="form.reporter" /></el-form-item></el-col>
          <el-col :span="12">
            <el-form-item label="填报日期">
              <el-date-picker v-model="form.reportDate" type="date" value-format="YYYY-MM-DD" placeholder="选择日期" style="width: 100%" />
            </el-form-item>
          </el-col>
          <el-col :span="24"><el-form-item label="核心优势"><el-input v-model="form.coreAdvantages" type="textarea" :rows="2" /></el-form-item></el-col>
        </el-row>
      </el-form>
      <template #footer>
        <el-button @click="dialogVisible = false">{{ dialogType === 'view' ? '关 闭' : '取 消' }}</el-button>
        <el-button v-if="dialogType !== 'view'" type="primary" :loading="submitting" @click="submitForm">确 定</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script>
import { getMedicalDevicePage, addMedicalDevice, updateMedicalDevice, deleteMedicalDevice } from '@/api/medicalDevice'
import tableHeightMixin from '@/mixin/tableHeight'

// 当天日期字符串（填报日期 NOT NULL，默认当天）
function todayStr() {
  const d = new Date()
  const pad = n => String(n).padStart(2, '0')
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`
}

function defaultForm() {
  return {
    id: undefined,
    productId: undefined,
    productCategory: '',
    productName: '',
    modelSpecification: '',
    registrationCertificateNo: '',
    deviceManagementClass: '',
    deviceSubcategory: '',
    productCategoryL1: '',
    productCategoryL2: '',
    holderName: '',
    holderCreditCode: '',
    manufacturerName: '',
    manufacturerCreditCode: '',
    marketStatus: '',
    medicalInsuranceCategory: '',
    applicableDiseases: '',
    functionKeywords: '',
    applicableDepartments: '',
    mainMaterials: '',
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
    reportDate: todayStr()
  }
}

export default {
  name: 'MedicalDevice',
  mixins: [tableHeightMixin],
  data() {
    return {
      loading: false,
      submitting: false,
      list: [],
      total: 0,
      queryParams: { pageNum: 1, pageSize: 10, keyword: '', productCategory: '', deviceManagementClass: '', medicalInsuranceCategory: '', marketStatus: '' },
      marketStatusOpts: ['在产', '停产', '注销', '待上市'],
      managementClassOpts: ['第一类', '第二类', '第三类'],
      insuranceOpts: ['甲类', '乙类', '丙类', '非医保'],
      categoryOpts: ['手术器械', '医用电子仪器', '医用超声仪器', '医用高频仪器', '医用耗材', '体外诊断试剂', '其他'],
      dialogVisible: false,
      dialogType: 'add',
      form: defaultForm(),
      rules: {
        productName: [{ required: true, message: '请输入产品名称', trigger: 'blur' }],
        modelSpecification: [{ required: true, message: '请输入型号/规格', trigger: 'blur' }],
        registrationCertificateNo: [{ required: true, message: '请输入注册证号', trigger: 'blur' }]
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
        const res = await getMedicalDevicePage(this.queryParams)
        this.list = res.records || []
        this.total = res.total || 0
      } catch (e) {
        this.list = []
        this.total = 0
      } finally {
        this.loading = false
      }
    },
    handleQuery() { this.queryParams.pageNum = 1; this.fetchList() },
    resetQuery() {
      this.queryParams = { pageNum: 1, pageSize: this.queryParams.pageSize, keyword: '', productCategory: '', deviceManagementClass: '', medicalInsuranceCategory: '', marketStatus: '' }
      this.fetchList()
    },
    handleSizeChange(size) { this.queryParams.pageSize = size; this.queryParams.pageNum = 1; this.fetchList() },
    handlePageChange(page) { this.queryParams.pageNum = page; this.fetchList() },
    handleAdd() { this.dialogType = 'add'; this.form = defaultForm(); this.dialogVisible = true },
    handleEdit(row) { this.dialogType = 'edit'; this.form = Object.assign(defaultForm(), row); this.dialogVisible = true },
    handleView(row) { this.dialogType = 'view'; this.form = Object.assign(defaultForm(), row); this.dialogVisible = true },
    submitForm() {
      // 字符串字段去首尾空格：全空格变空串会被必填校验拦截，也避免把纯空格存入库
      Object.keys(this.form).forEach(k => {
        if (typeof this.form[k] === 'string') this.form[k] = this.form[k].trim()
      })
      this.$refs.form.validate(valid => {
        if (!valid) return
        this.submitting = true
        const action = this.dialogType === 'add' ? addMedicalDevice(this.form) : updateMedicalDevice(this.form)
        action
          .then(() => {
            this.$message.success(this.dialogType === 'add' ? '新增成功' : '修改成功')
            this.dialogVisible = false
            this.fetchList()
          })
          .catch(() => {})
          .finally(() => { this.submitting = false })
      })
    },
    handleDelete(row) {
      this.$confirm(`确认删除医疗器械「${row.productName}」吗？`, '提示', { type: 'warning' })
        .then(() => deleteMedicalDevice(row.id))
        .then(() => { this.$message.success('删除成功'); this.fetchList() })
        .catch(() => {})
    },
    resetForm() { this.$refs.form && this.$refs.form.clearValidate() },
    statusTagType(s) {
      if (s === '在产' || s === '待上市') return 'success'
      if (s === '停产' || s === '注销') return 'danger'
      return 'warning'
    }
  }
}
</script>
