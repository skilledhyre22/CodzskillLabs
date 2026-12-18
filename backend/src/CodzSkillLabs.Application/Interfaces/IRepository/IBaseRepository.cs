using System;
using System.Collections.Generic;
using System.Data;
using System.Linq.Expressions;
using System.Text;
using CodzSkillLabs.Domain.Common;

namespace CodzSkillLabs.Application.Interfaces.IRepository
{
    public interface IBaseRepository<T> where T : BaseEntity, new()
    {
        #region async methods
        Task AddAsync(T model);

        Task AddRangeAsync(IEnumerable<T> entities);
        Task DeleteAsync(T model);

        Task<int> CountAsync(Expression<Func<T, bool>> expression);
        Task DeleteByIdAsync(Guid id);

        Task<T> GetByIdAsync(Guid id);
        Task<T> FirstOrDefaultAsync(Expression<Func<T, bool>> expression);

        Task UpdateAsync(T model);

        Task<IEnumerable<TEntity>> SQLQueryAsync<TEntity>(FormattableString query, CancellationToken cancellationToken = default);
        Task<TEntity> FirstOrDefaultAsync<TEntity>(string sql, object? param = default, CommandType commandType = CommandType.Text, IDbTransaction? transaction = null);

        Task<IEnumerable<TEntity>> QueryAsync<TEntity>(string sql, object? param = default, CommandType commandType = CommandType.Text, IDbTransaction? transaction = null);
        Task<int> ExecuteAsync<TEntity>(string sql, object? param = default, CommandType commandType = CommandType.Text, IDbTransaction? transaction = null);

        Task<IEnumerable<T>> GetAllAsync(int pageNo, int pageSize);
        Task<IEnumerable<T>> GetAllAsync();
        #endregion
    }
}
