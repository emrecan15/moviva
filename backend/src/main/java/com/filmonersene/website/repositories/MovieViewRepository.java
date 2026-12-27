package com.filmonersene.website.repositories;

import java.time.LocalDateTime;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.filmonersene.website.entities.MovieView;

@Repository
public interface MovieViewRepository extends JpaRepository<MovieView, Long> {

	long countByMovieId(Long movieId);

	boolean existsByMovieIdAndUserIdAndViewedAtAfter(
			Long movieId,
			Long userId,
			LocalDateTime afterTime
	);
}