// Asset: urban_street_bench | Pack: school_campus | OpenPoly3D V1.0 Recipe
// Archetype: ergonomic_furniture | Rig: static_diorama | Pivot: bottom-center

export const meta = {
    id: 'urban_street_bench',
    name: 'Urban Street Bench',
    pack: 'school_campus',
    archetype: 'ergonomic_furniture',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.05, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['seating', 'street_furniture', 'surface_placement'],
    sceneTags: ['bench', 'street', 'urban', 'park', 'campus', 'seating', 'furniture', 'wood', 'cast_iron', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'heritage_cedar', options: ['heritage_cedar', 'metro_slate', 'botanical_bronze'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        benchLength: { type: 'number', group: 'proportion', default: 1.80, min: 1.40, max: 2.20, step: 0.20 },
        hasBackrest: { type: 'boolean', group: 'structure', default: true },
        hasArmrests: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Heritage Park Bench', values: { colorway: 'heritage_cedar', accentColor: '', benchLength: 1.80, hasBackrest: true, hasArmrests: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Backless Bench', values: { colorway: 'metro_slate', accentColor: '', benchLength: 1.40, hasBackrest: false, hasArmrests: false, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Grand Civic Promenade', values: { colorway: 'botanical_bronze', accentColor: '', benchLength: 2.20, hasBackrest: true, hasArmrests: true, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Evening Walkway Glow', values: { colorway: 'metro_slate', accentColor: '#FF9E2C', benchLength: 1.80, hasBackrest: true, hasArmrests: false, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Modern Terrace Bench', values: { colorway: 'botanical_bronze', accentColor: '#00E5FF', benchLength: 1.60, hasBackrest: false, hasArmrests: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['urban_street_lamp', 'urban_trash_bin', 'campus_planter_box', 'bus_stop_shelter'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        makeGroup, makeMat, makeMesh, makeStrutBetween,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        inferSpatialPropRoleProfile, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['heritage_cedar', 'metro_slate', 'botanical_bronze'], 'heritage_cedar');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const benchLength = clamp(options.benchLength, 1.40, 2.20, 1.80);
    const hasBackrest = options.hasBackrest !== undefined ? Boolean(options.hasBackrest) : true;
    const hasArmrests = options.hasArmrests !== undefined ? Boolean(options.hasArmrests) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, benchLength, hasBackrest, hasArmrests, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        heritage_cedar: { wood: '#9C6B3F', woodDark: '#6E4726', iron: '#353C46', brass: '#D4A24C', stone: '#7A828E', glow: '#FF9E2C' },
        metro_slate: { wood: '#7C624A', woodDark: '#524032', iron: '#2A3038', brass: '#B8C4D0', stone: '#68707C', glow: '#00E5FF' },
        botanical_bronze: { wood: '#8D5B34', woodDark: '#5E3A20', iron: '#2E433B', brass: '#C99A49', stone: '#7C8078', glow: '#FFB84D' }
    };
    const pal = PALETTES[colorway] || PALETTES.heritage_cedar;
    const glowHex = resolveHex(accentColor, pal.glow);

    const hasCenterFrame = benchLength >= 2.0;
    const L = strictLayout({
        S,
        benchW: benchLength * S,
        seatTopY: 0.45 * S,
        seatD: 0.48 * S,
        frameH: 0.415 * S,
        frameThick: 0.048 * S,
        frameSpanX: (benchLength * 0.5 - 0.16) * S,
        footH: 0.042 * S,
        footW: 0.095 * S,
        footD: 0.135 * S,
        slatThick: 0.032 * S,
        slatDepth: 0.076 * S,
        apronH: 0.056 * S,
        apronD: 0.036 * S,
        backTiltRad: 0.26,
        backH: 0.41 * S,
        armH: 0.205 * S,
        plaqueW: 0.24 * S,
        plaqueH: 0.056 * S,
        rBolt: 0.011 * S,
        rTieRod: 0.016 * S,
        rCollar: 0.028 * S,
        rArmTube: 0.017 * S,
        smoothness: clamp(roleProfile.smoothness, 2.2, 2.6, 2.4)
    });

    const matWood = makeMat('mat_bench_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.72, metalness: 0.03,
        microKind: 'wood', weathering: 'subtle', aoMode: 'warm'
    });
    const matWoodTrim = makeMat('mat_bench_wood_trim', 'wood_natural', {
        color: pal.woodDark, roughness: 0.74, metalness: 0.03,
        microKind: 'wood', weathering: 'subtle', aoMode: 'warm'
    });
    const matIron = makeMat('mat_bench_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86,
        microKind: 'metal', weathering: 'subtle'
    });
    const matBrass = makeMat('mat_bench_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
    });
    const matStone = makeMat('mat_bench_pad', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02,
        microKind: 'stone', weathering: 'subtle'
    });
    const matGlow = makeMat('mat_bench_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.12,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.12,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const matPlaqueDecal = makeCanvasDecal('mat_bench_plaque_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#C9983E';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#4A3416';
        ctx.lineWidth = Math.max(4, h * 0.055);
        ctx.strokeRect(w * 0.04, h * 0.10, w * 0.92, h * 0.80);
        for (const cx of [w * 0.09, w * 0.91]) {
            for (const cy of [h * 0.22, h * 0.78]) {
                ctx.beginPath();
                ctx.arc(cx, cy, h * 0.045, 0, Math.PI * 2);
                ctx.fillStyle = '#4A3416';
                ctx.fill();
            }
        }
        ctx.fillStyle = '#2B1D0B';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.font = `bold ${Math.round(h * 0.26)}px Georgia, serif`;
        ctx.fillText('METRO COMMONS', w * 0.5, h * 0.39, w * 0.74);
        ctx.font = `600 ${Math.round(h * 0.17)}px sans-serif`;
        ctx.fillText('CIVIC BENCH  •  EST. 1998', w * 0.5, h * 0.68, w * 0.72);
    }, { width: 512, height: 128, roughness: 0.28, metalness: 0.52, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.heritage_cedar;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_bench_wood) matByName.mat_bench_wood.color.set(p.wood);
        if (matByName.mat_bench_wood_trim) matByName.mat_bench_wood_trim.color.set(p.woodDark);
        if (matByName.mat_bench_iron) matByName.mat_bench_iron.color.set(p.iron);
        if (matByName.mat_bench_brass) matByName.mat_bench_brass.color.set(p.brass);
        if (matByName.mat_bench_pad) matByName.mat_bench_pad.color.set(p.stone);
        if (matByName.mat_bench_glow) {
            matByName.mat_bench_glow.color.set(g);
            setDayEmissive(matByName.mat_bench_glow, g, 0.12);
            setNightEmissive(matByName.mat_bench_glow, g, 1.55);
        }
    });

    const seatBaseGroup = makeGroup('bench_seat_assembly');
    animGroup.add(seatBaseGroup);

    // Frame X stations (2 outer frames, plus 1 center support on grand benches >= 2.0m)
    const frameXs = hasCenterFrame ? [-L.frameSpanX, 0, L.frameSpanX] : [-L.frameSpanX, L.frameSpanX];

    // Sculpted cast-iron A-frame side cheek (axis: 'x' maps 2D (u, v) -> 3D (-w, v, u), so u = +Z front, v = +Y up)
    const frameOuter2D = [
        [-0.22 * S, 0.03 * S],
        [-0.14 * S, 0.03 * S],
        [-0.11 * S, 0.28 * S],
        [0.11 * S, 0.28 * S],
        [0.14 * S, 0.03 * S],
        [0.22 * S, 0.03 * S],
        [0.24 * S, 0.34 * S],
        [0.21 * S, L.frameH],
        [-0.22 * S, L.frameH],
        [-0.24 * S, 0.34 * S]
    ];
    const frameHole2D = [
        [-0.08 * S, 0.315 * S],
        [0.08 * S, 0.315 * S],
        [0.07 * S, 0.375 * S],
        [-0.07 * S, 0.375 * S]
    ];
    const frameGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(frameOuter2D, L.frameThick, 0.008 * S, {
        axis: 'x', cornerRadius: 0.018 * S, cornerSegments: 3, bevelSegments: 2, holes: [frameHole2D]
    }));
    const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.footW, L.footH, L.footD, 0.010 * S, 2, L.smoothness));
    const anchorBoltGeo = new THREE.CylinderGeometry(L.rBolt * 0.85, L.rBolt * 0.95, 0.016 * S, 6);
    const carriageBoltGeo = new THREE.SphereGeometry(L.rBolt, 8, 5);
    carriageBoltGeo.scale(1.0, 0.48, 1.0);

    for (let i = 0; i < frameXs.length; i++) {
        const fx = frameXs[i];
        const tag = fx < -0.01 ? 'r' : (fx > 0.01 ? 'l' : 'c');
        const frameMesh = markNamedPart(makeMesh(`bench_frame_${tag}`, frameGeo, matIron));
        frameMesh.position.set(fx, 0, 0);
        seatBaseGroup.add(frameMesh);

        for (const sz of [-1, 1]) {
            const zTag = sz > 0 ? 'f' : 'b';
            const fz = sz * 0.18 * S;
            const foot = markNamedPart(makeMesh(`bench_foot_${tag}_${zTag}`, footGeo, matStone));
            foot.position.set(fx, L.footH * 0.5, fz);
            seatBaseGroup.add(foot);

            for (const bx of [-1, 1]) {
                const bolt = makeMesh(`bench_anchor_bolt_${tag}_${zTag}_${bx > 0 ? 'l' : 'r'}`, anchorBoltGeo, matBrass);
                bolt.position.set(fx + bx * 0.028 * S, L.footH + 0.005 * S, fz + sz * 0.032 * S);
                seatBaseGroup.add(bolt);
            }
        }
    }

    // Continuous front & rear under-seat iron apron rails + diagonal structural braces
    const apronSpanW = L.frameSpanX * 2 + 0.02 * S;
    const apronY = L.frameH - L.apronH * 0.5 - 0.012 * S;
    const frontApron = markNamedPart(makeMesh('bench_apron_front', bakeConvexEdgeHighlight(makeRoundedBox(apronSpanW, L.apronH, L.apronD, 0.008 * S, 2, L.smoothness)), matIron));
    frontApron.position.set(0, apronY, 0.145 * S);
    const rearApron = markNamedPart(makeMesh('bench_apron_rear', bakeConvexEdgeHighlight(makeRoundedBox(apronSpanW, L.apronH, L.apronD, 0.008 * S, 2, L.smoothness)), matIron));
    rearApron.position.set(0, apronY, -0.145 * S);
    seatBaseGroup.add(frontApron, rearApron);

    // Lower longitudinal tie-rod stretcher + decorative turned brass collars
    const tieY = 0.21 * S;
    makeStrutBetween('bench_tie_rod', [-L.frameSpanX, tieY, 0], [L.frameSpanX, tieY, 0], L.rTieRod, matIron, { parent: seatBaseGroup, embed: 0.018 * S });
    const collarGeo = makeLatheProfile([
        [0, -0.026 * S], [L.rCollar * 0.82, -0.026 * S], [L.rCollar, -0.012 * S],
        [L.rCollar, 0.012 * S], [L.rCollar * 0.82, 0.026 * S], [0, 0.026 * S]
    ], 10);
    for (const cx of [-L.frameSpanX + 0.045 * S, L.frameSpanX - 0.045 * S]) {
        const collar = makeMesh(`bench_tie_collar_${cx > 0 ? 'l' : 'r'}`, collarGeo, matBrass);
        collar.rotation.z = -Math.PI * 0.5;
        collar.position.set(cx, tieY, 0);
        seatBaseGroup.add(collar);
    }

    // Diagonal cast-iron under-seat anti-sway struts connecting frames to front/rear aprons
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const outerX = sx * L.frameSpanX;
        const innerX = sx * (L.frameSpanX - 0.24 * S);
        makeStrutBetween(`bench_brace_front_${tag}`, [outerX, tieY + 0.01 * S, 0.02 * S], [innerX, apronY, 0.145 * S], 0.013 * S, matIron, { parent: seatBaseGroup, embed: 0.016 * S });
        makeStrutBetween(`bench_brace_rear_${tag}`, [outerX, tieY + 0.01 * S, -0.02 * S], [innerX, apronY, -0.145 * S], 0.013 * S, matIron, { parent: seatBaseGroup, embed: 0.016 * S });
    }

    // Recessed under-seat architectural LED lightbar housing & localized night glow strip
    const ledBarW = apronSpanW * 0.72;
    const ledHousing = markNamedPart(makeMesh('bench_led_housing', makeRecessedPanel(ledBarW, 0.026 * S, 0.034 * S, 0.006 * S, 0.014 * S, 0.004 * S, { upAxis: '-y' }), matIron));
    ledHousing.position.set(0, apronY - L.apronH * 0.5 - 0.008 * S, 0.115 * S);
    const ledStrip = markNamedPart(makeMesh('bench_led_strip', makeRoundedBox(ledBarW - 0.024 * S, 0.010 * S, 0.016 * S, 0.003 * S, 1, 2.5), matGlow, false));
    ledStrip.position.set(0, apronY - L.apronH * 0.5 - 0.012 * S, 0.115 * S);
    seatBaseGroup.add(ledHousing, ledStrip);

    // 5 Contoured ergonomic wooden seat slats with waterfall front & brass carriage bolts
    const seatSlatSpecs = [
        { z: 0.200 * S, yOff: -0.010 * S, tiltX: 0.17 },
        { z: 0.104 * S, yOff: 0.002 * S, tiltX: 0.03 },
        { z: 0.004 * S, yOff: -0.002 * S, tiltX: -0.04 },
        { z: -0.096 * S, yOff: -0.006 * S, tiltX: -0.07 },
        { z: -0.194 * S, yOff: -0.004 * S, tiltX: -0.04 }
    ];
    const seatSlatGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.benchW, L.slatThick, L.slatDepth, 0.009 * S, 2, L.smoothness));
    for (let s = 0; s < seatSlatSpecs.length; s++) {
        const sp = seatSlatSpecs[s];
        const slatMat = (s === 0 || s === 4) ? matWoodTrim : matWood;
        const slat = markNamedPart(makeMesh(`bench_seat_slat_${s + 1}`, seatSlatGeo, slatMat));
        const slatY = L.seatTopY - L.slatThick * 0.5 + sp.yOff;
        slat.position.set(0, slatY, sp.z);
        slat.rotation.set(sp.tiltX + (rand() - 0.5) * 0.012, 0, (rand() - 0.5) * 0.006);
        seatBaseGroup.add(slat);

        for (let fi = 0; fi < frameXs.length; fi++) {
            const bolt = makeMesh(`bench_seat_bolt_${s + 1}_${fi + 1}`, carriageBoltGeo, matBrass);
            bolt.position.set(frameXs[fi], slatY + L.slatThick * 0.5 + 0.001 * S, sp.z);
            bolt.rotation.x = sp.tiltX;
            seatBaseGroup.add(bolt);
        }
    }

    // Backrest assembly (conditional on hasBackrest)
    const backrestGroup = makeGroup('bench_backrest_assembly');
    if (hasBackrest) {
        animGroup.add(backrestGroup);

        // Curved cast-iron backrest stanchions rising from rear of each frame
        const stanchion2D = [
            [-0.22 * S, L.frameH - 0.045 * S],
            [-0.145 * S, L.frameH - 0.045 * S],
            [-0.165 * S, L.frameH + 0.06 * S],
            [-0.265 * S, L.frameH + L.backH + 0.015 * S],
            [-0.315 * S, L.frameH + L.backH + 0.025 * S],
            [-0.325 * S, L.frameH + L.backH - 0.01 * S],
            [-0.235 * S, L.frameH + 0.05 * S]
        ];
        const stanchionGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(stanchion2D, L.frameThick * 0.82, 0.006 * S, {
            axis: 'x', cornerRadius: 0.012 * S, cornerSegments: 2, bevelSegments: 2
        }));
        const rearSpineGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.034 * S, L.backH * 0.82, 0.018 * S, 0.005 * S, 1, 2.5));

        for (let i = 0; i < frameXs.length; i++) {
            const fx = frameXs[i];
            const tag = fx < -0.01 ? 'r' : (fx > 0.01 ? 'l' : 'c');
            const stan = markNamedPart(makeMesh(`bench_back_stanchion_${tag}`, stanchionGeo, matIron));
            stan.position.set(fx, 0, 0);
            backrestGroup.add(stan);

            // Rear spine reinforcement plate visible in BACK 3/4 view
            const spine = makeMesh(`bench_back_spine_${tag}`, rearSpineGeo, matIron);
            spine.position.set(fx, L.frameH + L.backH * 0.50, -0.258 * S);
            spine.rotation.x = -L.backTiltRad;
            backrestGroup.add(spine);
        }

        // 4 Contoured wooden backrest slats + commemorative brass plaque on top slat
        const backSlatGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.benchW, L.slatDepth * 0.96, L.slatThick, 0.009 * S, 2, L.smoothness));
        for (let b = 0; b < 4; b++) {
            const frac = (b + 0.5) / 4;
            const by = L.frameH + 0.06 * S + frac * (L.backH - 0.04 * S);
            const bz = -0.178 * S - (by - L.frameH) * Math.tan(L.backTiltRad);
            const bMat = (b === 3) ? matWoodTrim : matWood;
            const bSlat = markNamedPart(makeMesh(`bench_back_slat_${b + 1}`, backSlatGeo, bMat));
            bSlat.position.set(0, by, bz);
            bSlat.rotation.set(-L.backTiltRad + (rand() - 0.5) * 0.01, 0, (rand() - 0.5) * 0.005);
            backrestGroup.add(bSlat);

            for (let fi = 0; fi < frameXs.length; fi++) {
                const bolt = makeMesh(`bench_back_bolt_${b + 1}_${fi + 1}`, carriageBoltGeo, matBrass);
                bolt.position.set(frameXs[fi], by, bz + L.slatThick * 0.5 + 0.001 * S);
                bolt.rotation.x = Math.PI * 0.5 - L.backTiltRad;
                backrestGroup.add(bolt);
            }

            if (b === 3) {
                const plaqueFrame = markNamedPart(makeMesh('bench_plaque_frame', bakeConvexEdgeHighlight(makeRoundedBox(L.plaqueW, L.plaqueH, 0.014 * S, 0.004 * S, 2, 2.5)), matBrass));
                const nZ = Math.cos(L.backTiltRad);
                const nY = Math.sin(L.backTiltRad);
                const pOff = L.slatThick * 0.5 + 0.005 * S;
                plaqueFrame.position.set(0, by + nY * pOff, bz + nZ * pOff);
                plaqueFrame.rotation.x = -L.backTiltRad;
                backrestGroup.add(plaqueFrame);
                mountSurfaceDecal('bench_plaque_decal', plaqueFrame, matPlaqueDecal, [L.plaqueW * 0.88, L.plaqueH * 0.80], { face: '+z', surfaceOffset: 0.0045 });

                // Rear civic crest plate on -Z so BACK 3/4 view has an intentional focal accent
                const rearPlate = makeMesh('bench_rear_crest_plate', bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.044 * S, 0.012 * S, 0.004 * S, 1, 2.5)), matBrass);
                rearPlate.position.set(0, by - nY * pOff, bz - nZ * pOff);
                rearPlate.rotation.x = -L.backTiltRad;
                backrestGroup.add(rearPlate);
            }
        }

        // Rear horizontal cast-iron cross-tie between backrest stanchions
        makeStrutBetween('bench_back_rear_bar', [-L.frameSpanX, L.frameH + L.backH * 0.45, -0.252 * S], [L.frameSpanX, L.frameH + L.backH * 0.45, -0.252 * S], 0.013 * S, matIron, { parent: backrestGroup, embed: 0.015 * S });

        stanchionGeo.dispose();
        rearSpineGeo.dispose();
        backSlatGeo.dispose();
    } else {
        // When backless, mount commemorative brass plaque cleanly on the front apron rail
        const plaqueFrame = markNamedPart(makeMesh('bench_plaque_frame', bakeConvexEdgeHighlight(makeRoundedBox(L.plaqueW, L.plaqueH * 0.86, 0.014 * S, 0.004 * S, 2, 2.5)), matBrass));
        plaqueFrame.position.set(0, apronY, 0.145 * S + L.apronD * 0.5 + 0.005 * S);
        seatBaseGroup.add(plaqueFrame);
        mountSurfaceDecal('bench_plaque_decal', plaqueFrame, matPlaqueDecal, [L.plaqueW * 0.88, L.plaqueH * 0.70], { face: '+z', surfaceOffset: 0.0045 });
    }

    // Sculpted armrests (conditional on hasArmrests; adds center divider on grand benches >= 2.0m)
    if (hasArmrests) {
        const armXs = hasCenterFrame ? [-L.frameSpanX, 0, L.frameSpanX] : [-L.frameSpanX, L.frameSpanX];
        const armTopY = L.seatTopY + L.armH;
        const armRearZ = hasBackrest ? -0.215 * S : -0.175 * S;
        const armPts = [
            [0, L.frameH - 0.02 * S, 0.185 * S],
            [0, L.seatTopY + L.armH * 0.55, 0.215 * S],
            [0, armTopY, 0.165 * S],
            [0, armTopY, -0.02 * S],
            [0, armTopY - 0.005 * S, armRearZ + 0.03 * S],
            [0, L.frameH - 0.02 * S, armRearZ]
        ];
        const armLoopGeo = makeTaperedTube(armPts, L.rArmTube, 18, 8, { profile: 'd_trim', aspect: 1.25, normalHint: [0, 1, 0] });
        const armCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.024 * S, 0.34 * S, 0.008 * S, 2, L.smoothness));

        for (let i = 0; i < armXs.length; i++) {
            const ax = armXs[i];
            const tag = ax < -0.01 ? 'r' : (ax > 0.01 ? 'l' : 'c');
            const armLoop = markNamedPart(makeMesh(`bench_armrest_loop_${tag}`, armLoopGeo, matIron));
            armLoop.position.set(ax, 0, 0);
            seatBaseGroup.add(armLoop);

            if (tag !== 'c') {
                const cap = markNamedPart(makeMesh(`bench_armrest_cap_${tag}`, armCapGeo, matWoodTrim));
                cap.position.set(ax, armTopY + 0.012 * S, 0.005 * S);
                seatBaseGroup.add(cap);
                for (const bz of [-0.11 * S, 0.11 * S]) {
                    const bolt = makeMesh(`bench_arm_bolt_${tag}_${bz > 0 ? 'f' : 'b'}`, carriageBoltGeo, matBrass);
                    bolt.position.set(ax, armTopY + 0.025 * S, bz);
                    seatBaseGroup.add(bolt);
                }
            }
        }
        armLoopGeo.dispose();
        armCapGeo.dispose();
    }

    frameGeo.dispose();
    footGeo.dispose();
    anchorBoltGeo.dispose();
    carriageBoltGeo.dispose();
    collarGeo.dispose();
    seatSlatGeo.dispose();

    // Standard seating sockets (ergonomic seatTopY = 0.45 * S)
    addSocket('seat_point', animGroup, [0, L.seatTopY, 0.02 * S], [0, 0, 0], { accepts: ['character_rider', 'prop_small'] });
    addSocket('seat_point_1', animGroup, [L.benchW * 0.28, L.seatTopY, 0.02 * S], [0, 0, 0], { accepts: ['character_rider', 'prop_small'] });
    addSocket('seat_point_2', animGroup, [-L.benchW * 0.28, L.seatTopY, 0.02 * S], [0, 0, 0], { accepts: ['character_rider', 'prop_small'] });

    // Analytical low-poly colliders
    addAutoCollider(seatBaseGroup, { name: 'col_bench_seat', type: 'box', parentNode: animGroup, layer: 'prop' });
    if (hasBackrest) {
        addAutoCollider(backrestGroup, { name: 'col_bench_back', type: 'box', parentNode: animGroup, layer: 'prop' });
    }

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}