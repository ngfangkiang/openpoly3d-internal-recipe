// Asset: racing_curb_block | Pack: racing_pack | OpenPoly3D V1.0 Recipe
// Modular 8.0m motorsport apex curb block track module with chamfered alternating kerbs, tire barriers, and FIA marshal LEDs.
export const meta = {
    id: 'racing_curb_block',
    name: 'Racing Curb Block',
    pack: 'racing_pack',
    archetype: 'road_track_bridge',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 8.0,
    placement: { surface: 'floor', clearanceRadius: 4.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_track_8m', 'tiling_surface', 'apex_curb'],
    sceneTags: ['racing', 'track', 'curb', 'kerb', 'motorsport', 'apex', 'circuit', 'modular'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 42, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'gp_crimson', options: ['gp_crimson', 'endurance_cobalt', 'neon_drift'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        curbHeight: { type: 'number', group: 'proportion', default: 0.18, min: 0.12, max: 0.26, step: 0.02 },
        kerbSegments: { type: 'number', group: 'structure', default: 8, min: 6, max: 10, step: 2 },
        hasTireBarrier: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'GP Crimson Apex', values: { colorway: 'gp_crimson', accentColor: '', curbHeight: 0.18, kerbSegments: 8, hasTireBarrier: true, nightMode: false } },
        compact_min: { label: 'Open Low-Kerb Strip', values: { colorway: 'gp_crimson', accentColor: '', curbHeight: 0.12, kerbSegments: 6, hasTireBarrier: false, nightMode: false } },
        grand_max: { label: 'Endurance High-Kerb', values: { colorway: 'endurance_cobalt', accentColor: '', curbHeight: 0.26, kerbSegments: 10, hasTireBarrier: true, nightMode: false } },
        night_or_state: { label: 'Neon Drift Night', values: { colorway: 'neon_drift', accentColor: '#00E5FF', curbHeight: 0.20, kerbSegments: 8, hasTireBarrier: true, nightMode: true } },
        alt_silhouette: { label: 'Runoff Open Cobalt', values: { colorway: 'endurance_cobalt', accentColor: '#FF9E2C', curbHeight: 0.22, kerbSegments: 8, hasTireBarrier: false, nightMode: false } }
    },
    relatedAssets: ['racing_start_gantry', 'racing_pit_wall_barrier', 'racing_chicane_track', 'racing_gt_supercar'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeRecessedPanel,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['gp_crimson', 'endurance_cobalt', 'neon_drift'], 'gp_crimson');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const curbHeight = clamp(options.curbHeight, 0.12, 0.26, 0.18);
    const kerbSegments = clampInt(options.kerbSegments, 6, 10, 8);
    const hasTireBarrier = options.hasTireBarrier !== undefined ? Boolean(options.hasTireBarrier) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, curbHeight, kerbSegments, hasTireBarrier, nightMode });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        gp_crimson: {
            asphalt: '#282D35', apron: '#58616D', kerbA: '#D6333F', kerbB: '#F3F5F8',
            line: '#F3F5F8', tire: '#24272C', steel: '#B8C4D0', signBg: '#1E242E', glow: '#FF9E2C'
        },
        endurance_cobalt: {
            asphalt: '#252B36', apron: '#4E5866', kerbA: '#2F6FD6', kerbB: '#F2C94C',
            line: '#F2C94C', tire: '#22252A', steel: '#9AA8B8', signBg: '#19263D', glow: '#00E5FF'
        },
        neon_drift: {
            asphalt: '#1D222B', apron: '#383F4C', kerbA: '#E6397A', kerbB: '#DCE6F2',
            line: '#00E5FF', tire: '#1C1F24', steel: '#6E7A8A', signBg: '#161B26', glow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.gp_crimson;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        snap: 8.0,
        roadW: 5.20,
        curbW: 0.72,
        apronW: 0.68,
        deckH: 0.20,
        apronH: 0.184,
        curbBedH: 0.180,
        curbH: curbHeight,
        kerbCount: kerbSegments,
        rTireMajor: 0.23,
        rTireTube: 0.105,
        barrierX: 3.64
    });

    const smoothVal = roleProfile.smoothness || 2.4;

    const matAsphalt = makeMat('mat_track_asphalt', 'stone_mineral', {
        color: pal.asphalt, roughness: 0.88, metalness: 0.02,
        microTexture: true, microKind: 'stone', normalScale: 0.45
    });
    const matApron = makeMat('mat_track_apron', 'stone_mineral', {
        color: pal.apron, roughness: 0.84, metalness: 0.03,
        microTexture: true, microKind: 'stone', normalScale: 0.35
    });
    const matKerbA = makeMat('mat_curb_primary', 'primary_surface', {
        color: pal.kerbA, roughness: 0.54, metalness: 0.04
    });
    const matKerbB = makeMat('mat_curb_secondary', 'secondary_trim', {
        color: pal.kerbB, roughness: 0.56, metalness: 0.04
    });
    const matLine = makeMat('mat_track_line', 'secondary_trim', {
        color: pal.line, roughness: 0.60, metalness: 0.02
    });
    const matTire = makeMat('mat_tire_rubber', 'stone_mineral', {
        color: pal.tire, roughness: 0.82, metalness: 0.04,
        microTexture: true, microKind: 'rubber', normalScale: 0.50
    });
    const matSteel = makeMat('mat_barrier_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matGlow = makeMat('mat_apex_emissive', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matTrackDecal = makeCanvasDecal('decal_track_skid', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = 'rgba(14, 16, 20, 0.34)';
        for (const sx of [0.22, 0.34, 0.66, 0.78]) {
            const grad = ctx.createLinearGradient(w * sx, 0, w * sx, h);
            grad.addColorStop(0, 'rgba(12,14,18,0.0)');
            grad.addColorStop(0.25, 'rgba(12,14,18,0.42)');
            grad.addColorStop(0.75, 'rgba(12,14,18,0.38)');
            grad.addColorStop(1, 'rgba(12,14,18,0.0)');
            ctx.fillStyle = grad;
            ctx.fillRect(w * (sx - 0.032), h * 0.06, w * 0.064, h * 0.88);
        }
        ctx.strokeStyle = 'rgba(244, 246, 250, 0.72)';
        ctx.lineWidth = Math.round(w * 0.022);
        ctx.beginPath();
        ctx.moveTo(w * 0.36, h * 0.60);
        ctx.lineTo(w * 0.50, h * 0.44);
        ctx.lineTo(w * 0.64, h * 0.60);
        ctx.stroke();
        ctx.fillStyle = 'rgba(244, 246, 250, 0.80)';
        ctx.font = `900 ${Math.round(w * 0.11)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('APEX', w * 0.50, h * 0.72, w * 0.60);
    }, { width: 512, height: 512, roughness: 0.86, metalness: 0.02, polygonOffset: true });

    const matBoardFront = makeCanvasDecal('decal_apex_board_front', (ctx, w, h) => {
        ctx.fillStyle = pal.signBg;
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = pal.kerbA;
        ctx.fillRect(0, 0, w, h * 0.22);
        ctx.fillStyle = pal.kerbB;
        ctx.fillRect(0, h * 0.86, w, h * 0.14);
        ctx.fillStyle = '#FFFFFF';
        ctx.font = `900 ${Math.round(h * 0.42)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('50M', w * 0.50, h * 0.54, w * 0.86);
    }, { width: 512, height: 256, roughness: 0.44, metalness: 0.08, transparent: false, polygonOffset: true });

    const matBoardBack = makeCanvasDecal('decal_apex_board_back', (ctx, w, h) => {
        ctx.fillStyle = '#242A34';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = pal.kerbA;
        for (let i = -2; i < 6; i++) {
            ctx.beginPath();
            ctx.moveTo(i * 110, h);
            ctx.lineTo(i * 110 + 50, h);
            ctx.lineTo(i * 110 + 130, 0);
            ctx.lineTo(i * 110 + 80, 0);
            ctx.closePath();
            ctx.fill();
        }
        ctx.fillStyle = '#E6ECF2';
        ctx.font = `800 ${Math.round(h * 0.24)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('SECTOR 02', w * 0.50, h * 0.50, w * 0.82);
    }, { width: 512, height: 256, roughness: 0.52, metalness: 0.12, transparent: false, polygonOffset: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.gp_crimson;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_track_asphalt) matByName.mat_track_asphalt.color.set(p.asphalt);
        if (matByName.mat_track_apron) matByName.mat_track_apron.color.set(p.apron);
        if (matByName.mat_curb_primary) matByName.mat_curb_primary.color.set(p.kerbA);
        if (matByName.mat_curb_secondary) matByName.mat_curb_secondary.color.set(p.kerbB);
        if (matByName.mat_track_line) matByName.mat_track_line.color.set(p.line);
        if (matByName.mat_tire_rubber) matByName.mat_tire_rubber.color.set(p.tire);
        if (matByName.mat_barrier_steel) matByName.mat_barrier_steel.color.set(p.steel);
        if (matByName.mat_apex_emissive) {
            matByName.mat_apex_emissive.color.set(g);
            setDayEmissive(matByName.mat_apex_emissive, g, 0.25);
            setNightEmissive(matByName.mat_apex_emissive, g, 1.55);
        }
    });

    const roadDeck = markNamedPart(makeMesh(
        'road_deck_slab',
        makeRoundedBox(L.roadW, L.deckH, L.snap, 0.015, { segments: 1, smoothness: smoothVal, flatAxes: ['z'] }),
        matAsphalt
    ));
    roadDeck.position.set(0, L.deckH * 0.5, 0);
    animGroup.add(roadDeck);

    mountSurfaceDecal('track_apex_decal', roadDeck, matTrackDecal, [3.5, 5.2], {
        face: '+y', surfaceOffset: 0.0045
    });

    const dashGeo = makeRoundedBox(0.14, 0.016, 1.32, 0.004, 1, 2.6);
    for (let i = 0; i < 3; i++) {
        const dz = -L.snap * 0.5 + (i + 0.5) * (L.snap / 3);
        const dash = makeMesh(`track_center_dash_${i + 1}`, dashGeo, matLine);
        dash.position.set(0, L.deckH + 0.008, dz);
        animGroup.add(dash);
    }
    dashGeo.dispose();

    const blockPitch = L.snap / L.kerbCount;
    const blockLen = blockPitch - 0.016;
    const kerbHalfW = (L.curbW - 0.016) * 0.5;
    const kerbPtsL = [
        [-kerbHalfW, 0],
        [-kerbHalfW, L.curbH * 0.34],
        [-kerbHalfW * 0.35, L.curbH * 0.68],
        [kerbHalfW * 0.58, L.curbH],
        [kerbHalfW, L.curbH * 0.88],
        [kerbHalfW, 0]
    ];
    const kerbPtsR = kerbPtsL.map(([x, y]) => [-x, y]).reverse();
    const kerbGeoL = bakeConvexEdgeHighlight(makeBeveledExtrude(kerbPtsL, blockLen, 0.012, { axis: 'z', bevelSegments: 2 }));
    const kerbGeoR = bakeConvexEdgeHighlight(makeBeveledExtrude(kerbPtsR, blockLen, 0.012, { axis: 'z', bevelSegments: 2 }));
    const cleatGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.curbW * 0.52, 0.028, blockLen * 0.38, 0.006, 1, 2.4));

    const drainGeo = makeRecessedPanel(0.32, 0.05, 0.56, 0.04, 0.036, 0.006, { upAxis: '+y' });
    const studGeo = makeRoundedBox(0.085, 0.026, 0.095, 0.006, 1, 2.4);

    const tireGeo = new THREE.TorusGeometry(L.rTireMajor, L.rTireTube, 7, 10);
    tireGeo.rotateX(Math.PI * 0.5);
    const tireCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.28, 0.036, 0.28, 0.008, 1, 2.4));
    const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.09, 0.68, 0.09, 0.010, 1, 2.5));
    const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.065, 0.16, L.snap, 0.012, { segments: 1, smoothness: smoothVal, flatAxes: ['z'] }));
    const ledHousingGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.09, 0.12, 0.62, 0.012, 1, 2.4));
    const ledStripGeo = makeRoundedBox(0.032, 0.064, 0.52, 0.005, 1, 2.4);

    const curbColliders = { l: [], r: [] };

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const curbCenterX = sgn * (L.roadW * 0.5 + L.curbW * 0.5);
        const apronCenterX = sgn * (L.roadW * 0.5 + L.curbW + L.apronW * 0.5);

        const curbBed = markNamedPart(makeMesh(
            `curb_bed_${tag}`,
            makeRoundedBox(L.curbW, L.curbBedH, L.snap, 0.012, { segments: 1, smoothness: smoothVal, flatAxes: ['z'] }),
            matApron
        ));
        curbBed.position.set(curbCenterX, L.curbBedH * 0.5, 0);
        animGroup.add(curbBed);
        curbColliders[tag].push(curbBed);

        const apron = markNamedPart(makeMesh(
            `runoff_apron_${tag}`,
            makeRoundedBox(L.apronW, L.apronH, L.snap, 0.014, { segments: 1, smoothness: smoothVal, flatAxes: ['z'] }),
            matApron
        ));
        apron.position.set(apronCenterX, L.apronH * 0.5, 0);
        animGroup.add(apron);
        curbColliders[tag].push(apron);

        const limitLine = makeMesh(
            `track_limit_line_${tag}`,
            makeRoundedBox(0.11, 0.015, L.snap, 0.003, { segments: 1, smoothness: smoothVal, flatAxes: ['z'] }),
            matLine
        );
        limitLine.position.set(sgn * (L.roadW * 0.5 - 0.18), L.deckH + 0.0075, 0);
        animGroup.add(limitLine);

        const kerbGeo = sgn > 0 ? kerbGeoL : kerbGeoR;
        for (let i = 0; i < L.kerbCount; i++) {
            const kz = -L.snap * 0.5 + (i + 0.5) * blockPitch;
            const matBlock = ((i + (sgn > 0 ? 0 : 1)) % 2 === 0) ? matKerbA : matKerbB;
            const blk = makeMesh(`kerb_block_${tag}_${i + 1}`, kerbGeo, matBlock);
            blk.position.set(curbCenterX, L.curbBedH - 0.012, kz);
            if (i === 0) markNamedPart(blk);
            animGroup.add(blk);
            curbColliders[tag].push(blk);

            const cleat = makeMesh(`kerb_cleat_${tag}_${i + 1}`, cleatGeo, matBlock);
            cleat.position.set(curbCenterX + sgn * (L.curbW * 0.12), L.curbBedH + L.curbH * 0.80, kz);
            cleat.rotation.z = sgn * 0.24;
            animGroup.add(cleat);
        }

        const drain = markNamedPart(makeMesh(`track_drain_${tag}`, drainGeo, matSteel));
        drain.position.set(sgn * (L.roadW * 0.5 - 0.36), L.deckH - 0.018, sgn * 1.85);
        animGroup.add(drain);

        for (let si = 0; si < 4; si++) {
            const sz = -3.0 + si * 2.0;
            const stud = makeMesh(`apex_stud_${tag}_${si + 1}`, studGeo, matGlow, false);
            stud.position.set(sgn * (L.roadW * 0.5 - 0.06), L.deckH + 0.013, sz);
            animGroup.add(stud);
        }

        if (hasTireBarrier) {
            const bx = sgn * L.barrierX;
            for (const pz of [-2.8, 0.0, 2.8]) {
                const post = makeMesh(`barrier_post_${tag}_${pz}`, postGeo, matSteel);
                post.position.set(bx + sgn * 0.20, L.apronH + 0.30, pz);
                animGroup.add(post);
                curbColliders[tag].push(post);
            }

            const railTop = markNamedPart(makeMesh(`barrier_rail_${tag}`, railGeo, matSteel));
            railTop.position.set(bx + sgn * 0.14, L.apronH + 0.52, 0);
            animGroup.add(railTop);
            curbColliders[tag].push(railTop);

            for (const tz of [-2.1, 0.0, 2.1]) {
                for (let tier = 0; tier < 2; tier++) {
                    const tire = makeMesh(`tire_stack_${tag}_${tz}_${tier + 1}`, tireGeo, matTire);
                    tire.position.set(bx - sgn * 0.06, L.apronH + L.rTireTube - 0.012 + tier * (L.rTireTube * 1.92), tz);
                    animGroup.add(tire);
                    curbColliders[tag].push(tire);
                }
                const cap = makeMesh(`tire_cap_${tag}_${tz}`, tireCapGeo, (tz === 0 ? matKerbA : matKerbB));
                cap.position.set(bx - sgn * 0.06, L.apronH + L.rTireTube * 3.84, tz);
                animGroup.add(cap);
            }

            const ledHost = markNamedPart(makeMesh(`marshal_led_box_${tag}`, ledHousingGeo, matSteel));
            ledHost.position.set(bx + sgn * 0.14, L.apronH + 0.66, sgn * 1.15);
            animGroup.add(ledHost);

            const ledStrip = makeMesh(`marshal_led_strip_${tag}`, ledStripGeo, matGlow, false);
            ledStrip.position.set(bx + sgn * 0.09, L.apronH + 0.66, sgn * 1.15);
            animGroup.add(ledStrip);
        }
    }

    if (hasTireBarrier) {
        const signX = L.barrierX + 0.14;
        const signZ = -2.05;
        const signStem = makeMesh('apex_board_stem', makeRoundedBox(0.08, 0.56, 0.08, 0.008, 1, 2.4), matSteel);
        signStem.position.set(signX, L.apronH + 0.72, signZ);
        animGroup.add(signStem);

        const signBoard = markNamedPart(makeMesh(
            'apex_distance_board',
            bakeConvexEdgeHighlight(makeRoundedBox(0.86, 0.44, 0.08, 0.014, 1, 2.4)),
            matSteel
        ));
        signBoard.position.set(signX - 0.12, L.apronH + 1.08, signZ);
        animGroup.add(signBoard);
        curbColliders.l.push(signBoard);

        mountSurfaceDecal('apex_board_decal_front', signBoard, matBoardFront, [0.78, 0.38], {
            face: '+z', surfaceOffset: 0.0045
        });
        mountSurfaceDecal('apex_board_decal_back', signBoard, matBoardBack, [0.78, 0.38], {
            face: '-z', surfaceOffset: 0.0045
        });
    }

    kerbGeoL.dispose();
    kerbGeoR.dispose();
    cleatGeo.dispose();
    drainGeo.dispose();
    studGeo.dispose();
    tireGeo.dispose();
    tireCapGeo.dispose();
    postGeo.dispose();
    railGeo.dispose();
    ledHousingGeo.dispose();
    ledStripGeo.dispose();

    addSocket('entry_port', animGroup, [0, L.deckH, -L.snap * 0.5], [0, Math.PI, 0], { accepts: ['road_port'] });
    addSocket('exit_port', animGroup, [0, L.deckH, L.snap * 0.5], [0, 0, 0], { accepts: ['road_port'] });

    addAutoCollider(roadDeck, { name: 'col_track_deck', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addAutoCollider(curbColliders.l, { name: 'col_curb_barrier_l', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(curbColliders.r, { name: 'col_curb_barrier_r', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}