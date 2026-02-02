module.exports = {
    ConvertTitleToSlug: function (title) {
        if (!title) return '';
        
        // 1. Chuyển về chữ thường
        let slug = title.toLowerCase();
        
        // 2. Xóa dấu tiếng Việt chuẩn
        slug = slug.normalize('NFD').replace(/[\u0300-\u036f]/g, '');
        slug = slug.replace(/[đĐ]/g, 'd');
        
        // 3. Xóa các ký tự đặc biệt (chỉ giữ lại chữ cái, số và khoảng trắng)
        // Ví dụ: "Samsung!!!" sẽ thành "samsung"
        slug = slug.replace(/[^a-z0-9\s]/g, '');
        
        // 4. Thay thế khoảng trắng bằng dấu gạch ngang
        slug = slug.replace(/\s+/g, '-');
        
        // 5. Xóa các dấu gạch ngang dư thừa ở đầu hoặc cuối chuỗi
        slug = slug.replace(/^-+|-+$/g, '');
        
        return slug;
    }
}