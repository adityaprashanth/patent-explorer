package com.patentexplorer;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Map;

@Service
public class PatentService {

    @Autowired
    private JdbcTemplate jdbcTemplate;

    public List<Map<String, Object>> searchPatents(String searchTerm) {
        
        String sql = "SELECT * FROM patents WHERE UPPER(TITLE_OF_INVENTION) LIKE ?";
        
        String preparedSearchTerm = "%" + searchTerm.toUpperCase() + "%";

        return jdbcTemplate.queryForList(sql, preparedSearchTerm);
    }
}