package com.patentexplorer;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;
import java.util.Map;

@RestController
public class PatentController {

    @Autowired
    private PatentService patentService;

    @CrossOrigin //allows our react front-end to call this API
    @GetMapping("/api/search")
    public List<Map<String, Object>> search(@RequestParam(name = "q") String query) {
        //it calls the service to perform the search and returns the results
        return patentService.searchPatents(query);
    }
}