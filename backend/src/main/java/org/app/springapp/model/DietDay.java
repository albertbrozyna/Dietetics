package org.app.springapp.model;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.RequiredArgsConstructor;

import java.time.LocalDate;
import java.util.List;
import java.util.Map;

@Builder
@RequiredArgsConstructor
@AllArgsConstructor
@Data
public class DietDay {
    private Map<Integer,Recipe> recipes;
}
