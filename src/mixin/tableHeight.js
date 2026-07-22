/**
 * 列表表格自适应高度 mixin
 *
 * 用法：
 *   import tableHeightMixin from '@/mixin/tableHeight'
 *   export default { mixins: [tableHeightMixin], ... }
 *   <el-table ref="table" :height="tableHeight" ...>
 *
 * 作用：计算表格可用高度，透传给 el-table 的 height，让表体固定高度、表内滚动，
 *      避免数据条数变化时（例如筛选后命中从 10 条变成 2 条）表格高度变化、分页栏上下跳动。
 */
export default {
  data() {
    return {
      tableHeight: null
    }
  },
  mounted() {
    this.calcTableHeight()
    this._resizeHandler = () => this.calcTableHeight()
    window.addEventListener('resize', this._resizeHandler)
  },
  beforeUnmount() {
    window.removeEventListener('resize', this._resizeHandler)
  },
  methods: {
    calcTableHeight() {
      this.$nextTick(() => {
        const tableRef = this.$refs.table
        const el = tableRef && tableRef.$el
        if (!el) return
        const top = el.getBoundingClientRect().top
        // 表格下方为分页栏 + 卡片/主区内边距 + 安全留白预留
        const RESERVED = 96
        const h = window.innerHeight - top - RESERVED
        this.tableHeight = h > 240 ? h : 240
      })
    }
  }
}
