<template>
  <div class="app-container">
    <!-- 搜索栏 -->
    <div class="filter-bar">
      <el-input
        v-model="queryParams.keyword"
        placeholder="专家姓名"
        clearable
        style="width: 220px"
        @keyup.enter="handleQuery"
      />
      <el-select v-model="queryParams.honer" placeholder="荣誉" clearable style="width: 160px">
        <el-option v-for="o in honerOpts" :key="o" :label="o" :value="o" />
      </el-select>
      <el-button type="primary"><el-icon><Search /></el-icon><span>查询</span></el-button>
      <el-button><el-icon><Refresh /></el-icon><span>重置</span></el-button>
      <el-button type="success"><el-icon><Plus /></el-icon><span>新增专家</span></el-button>
    </div>

    <!-- 列表 -->
    <el-card shadow="never">
      <el-table v-loading="loading" :data="list" border stripe>
        <el-table-column type="index" label="#" width="50" align="center" />
        <el-table-column prop="name" label="专家姓名" width="110" />
        <el-table-column prop="honer" label="荣誉" width="110" />
        <el-table-column prop="expertise" label="擅长领域" min-width="160" show-overflow-tooltip />
        <el-table-column prop="cooperativeUnit" label="合作单位" min-width="140" show-overflow-tooltip />
        <el-table-column prop="cooperativeProduct" label="合作产品" min-width="180" show-overflow-tooltip />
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
    <el-dialog :title="dialogType === 'view' ? '查看专家' : dialogType === 'edit' ? '编辑专家' : '新增专家'" v-model="dialogVisible" width="640px" @closed="resetForm">
      <el-form ref="form" :model="form" :rules="rules" :disabled="dialogType === 'view'" label-width="100px">
        <el-form-item label="专家姓名" prop="name">
          <el-input v-model="form.name" />
        </el-form-item>
        <el-form-item label="荣誉">
          <el-select v-model="form.honer" placeholder="请选择" clearable style="width: 100%">
            <el-option v-for="o in honerOpts" :key="o" :label="o" :value="o" />
          </el-select>
        </el-form-item>
        <el-form-item label="擅长领域"><el-input v-model="form.expertise" /></el-form-item>
        <el-form-item label="合作单位"><el-input v-model="form.cooperativeUnit" /></el-form-item>
        <el-form-item label="合作产品"><el-input v-model="form.cooperativeProduct" /></el-form-item>
        <el-form-item label="个人简介"><el-input v-model="form.introduction" type="textarea" :rows="3" /></el-form-item>
        <el-form-item label="联系方式"><el-input v-model="form.contactInfo" type="textarea" :rows="2" /></el-form-item>
        <el-form-item label="头像文件名"><el-input v-model="form.avatar" /></el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="dialogVisible = false">{{ dialogType === 'view' ? '关 闭' : '取 消' }}</el-button>
        <el-button v-if="dialogType !== 'view'" type="primary" :loading="submitting" @click="submitForm">确 定</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script>
import { getExpertPage, addExpert, updateExpert, deleteExpert } from '@/api/expert'

function defaultForm() {
  return {
    id: undefined,
    name: '',
    honer: '',
    introduction: '',
    expertise: '',
    cooperativeProduct: '',
    cooperativeUnit: '',
    contactInfo: '',
    avatar: ''
  }
}

export default {
  name: 'Expert',
  data() {
    return {
      loading: false,
      submitting: false,
      list: [],
      total: 0,
      queryParams: { pageNum: 1, pageSize: 10, keyword: '', honer: '' },
      honerOpts: ['院士', '国医大师'],
      dialogVisible: false,
      dialogType: 'add',
      form: defaultForm(),
      rules: {
        name: [{ required: true, message: '请输入专家姓名', trigger: 'blur' }]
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
        const res = await getExpertPage(this.queryParams)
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
      this.queryParams = { pageNum: 1, pageSize: this.queryParams.pageSize, keyword: '', honer: '' }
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
        const action = this.dialogType === 'add' ? addExpert(this.form) : updateExpert(this.form)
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
      this.$confirm(`确认删除专家「${row.name}」吗？`, '提示', { type: 'warning' })
        .then(() => deleteExpert(row.id))
        .then(() => { this.$message.success('删除成功'); this.fetchList() })
        .catch(() => {})
    },
    resetForm() { this.$refs.form && this.$refs.form.clearValidate() }
  }
}
</script>
