// Asset: rts_command_tent | Pack: rts_base | OpenPoly3D V1.0 Recipe
// Tactical RTS headquarters field tent with flared canvas roof, rolled entry vestibule, skinned faction pennant, and optional comms/sandbag perimeter.
export const meta = {
    id: 'rts_command_tent',
    name: 'RTS Command Tent',
    pack: 'rts_base',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.6, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'night_windows', 'equippable_sockets', 'skinned_flag'],
    sceneTags: ['building', 'rts', 'command_tent', 'military', 'hq', 'camp', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'olive_drab', options: ['olive_drab', 'desert_khaki', 'arctic_navy'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        tentWidth: { type: 'number', group: 'proportion', default: 4.8, min: 4.2, max: 5.4, step: 0.3 },
        roofStyle: { type: 'select', group: 'structure', default: 'a_frame', options: ['a_frame', 'camo_canopy'] },
        hasCommsAndSandbags: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Olive HQ Tent',
            values: { colorway: 'olive_drab', accentColor: '', tentWidth: 4.8, roofStyle: 'a_frame', hasCommsAndSandbags: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Forward Outpost',
            values: { colorway: 'desert_khaki', accentColor: '', tentWidth: 4.2, roofStyle: 'a_frame', hasCommsAndSandbags: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Theater Command HQ',
            values: { colorway: 'olive_drab', accentColor: '', tentWidth: 5.4, roofStyle: 'camo_canopy', hasCommsAndSandbags: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Night Ops Center',
            values: { colorway: 'arctic_navy', accentColor: '#00E5FF', tentWidth: 5.1, roofStyle: 'a_frame', hasCommsAndSandbags: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Shaded Field Canopy',
            values: { colorway: 'desert_khaki', accentColor: '#FF9E2C', tentWidth: 4.8, roofStyle: 'camo_canopy', hasCommsAndSandbags: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['rts_watch_tower', 'rts_supply_depot', 'rts_radar_truck', 'rts_barricade_wall'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeFlaredRoof, evalFlaredRoofY, makeLatheProfile, makeSubdividedSheet,
        makeSmoothBlob, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, mountPivotAtLocal, bindAutoSkinByAxis,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['olive_drab', 'desert_khaki', 'arctic_navy'], 'olive_drab');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const tentWidth = clamp(options.tentWidth, 4.2, 5.4, 4.8);
    const roofStyle = pick(options.roofStyle, ['a_frame', 'camo_canopy'], 'a_frame');
    const hasCommsAndSandbags = options.hasCommsAndSandbags !== undefined ? Boolean(options.hasCommsAndSandbags) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, tentWidth, roofStyle, hasCommsAndSandbags, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        olive_drab: {
            canvas: '#556B45', roof: '#465A38', trim: '#3B362C', earth: '#6D6556',
            wood: '#8A633C', sandbag: '#B8A47E', flag: '#C93B4B', steel: '#4A525C',
            brass: '#D4A24C', glow: '#FF9E2C'
        },
        desert_khaki: {
            canvas: '#C2A878', roof: '#A68C5E', trim: '#5C4832', earth: '#B89A6D',
            wood: '#7A5434', sandbag: '#D4BE94', flag: '#D97724', steel: '#5A554E',
            brass: '#D9A74A', glow: '#FFAE38'
        },
        arctic_navy: {
            canvas: '#485E75', roof: '#374B61', trim: '#29323D', earth: '#7C8894',
            wood: '#6E5845', sandbag: '#A7B4BF', flag: '#2F6FD6', steel: '#5A6775',
            brass: '#C9A45A', glow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.olive_drab;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        plinthW: (tentWidth + 1.55) * S,
        plinthH: 0.24 * S,
        plinthD: 5.25 * S,
        deckW: (tentWidth + 0.45) * S,
        deckH: 0.09 * S,
        deckD: 4.15 * S,
        tentW: tentWidth * S,
        wallH: 1.92 * S,
        tentD: 3.35 * S,
        roofW: (tentWidth + 0.72) * S,
        roofD: 4.05 * S,
        pitchH: (roofStyle === 'camo_canopy' ? 1.48 : 1.62) * S,
        roofThick: 0.14 * S,
        roofSag: (roofStyle === 'camo_canopy' ? 0.07 : 0.11) * S,
        entryW: 1.32 * S,
        entryH: 1.66 * S,
        entryD: 0.34 * S,
        flagPoleH: 4.25 * S,
        flagW: 1.12 * S,
        flagH: 0.62 * S,
        rPole: 0.055 * S,
        rFlap: 0.13 * S,
        rStake: 0.032 * S,
        rVent: 0.12 * S,
        rDish: 0.44 * S,
        wallTaper: roleProfile.wallTaper || 0.92
    });

    const matEarth = makeMat('mat_tent_earth', 'stone_mineral', {
        color: pal.earth, roughness: 0.90, metalness: 0.02, weathering: 'subtle'
    });
    const matWood = makeMat('mat_tent_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.74, metalness: 0.02, weathering: 'subtle'
    });
    const matCanvas = makeMat('mat_tent_canvas', 'primary_surface', {
        color: pal.canvas, roughness: 0.80, metalness: 0.02, microKind: 'cloth_fold', weathering: 'subtle'
    });
    const matRoof = makeMat('mat_tent_roof', 'primary_surface', {
        color: pal.roof, roughness: 0.78, metalness: 0.02, microKind: 'cloth_fold', weathering: 'subtle'
    });
    const matTrim = makeMat('mat_tent_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.72, metalness: 0.04, microKind: 'leather'
    });
    const matSandbag = makeMat('mat_tent_sandbag', 'cloth_accent', {
        color: pal.sandbag, roughness: 0.86, metalness: 0.01, microKind: 'cloth'
    });
    const matFlag = makeMat('mat_tent_flag', 'cloth_accent', {
        color: pal.flag, roughness: 0.68, metalness: 0.02, microKind: 'cloth_fold', side: THREE.DoubleSide
    });
    const matSteel = makeMat('mat_tent_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88
    });
    const matBrass = makeMat('mat_tent_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.58, hdrMetalness: 0.90
    });
    const matGlow = makeMat('mat_tent_glow', 'emissive_core', {
        color: glowHex, roughness: 0.16, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const hqDecalMat = makeCanvasDecal('mat_tent_hq_stencil', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.trim;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = 14;
        ctx2d.strokeRect(18, 18, w - 36, h - 36);
        ctx2d.fillStyle = '#F4EFE1';
        ctx2d.beginPath();
        const cx = w * 0.24, cy = h * 0.5, rOuter = h * 0.28, rInner = h * 0.12;
        for (let i = 0; i < 10; i++) {
            const ang = -Math.PI * 0.5 + (i * Math.PI) / 5;
            const rr = i % 2 === 0 ? rOuter : rInner;
            const px = cx + Math.cos(ang) * rr;
            const py = cy + Math.sin(ang) * rr;
            if (i === 0) ctx2d.moveTo(px, py); else ctx2d.lineTo(px, py);
        }
        ctx2d.closePath();
        ctx2d.fill();
        ctx2d.fillStyle = '#F4EFE1';
        ctx2d.font = 'bold 92px sans-serif';
        ctx2d.textAlign = 'left';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('HQ-01', w * 0.42, h * 0.52, w * 0.50);
    }, { width: 512, height: 192, roughness: 0.48, metalness: 0.08, transparent: false });

    const radarBadgeMat = makeCanvasDecal('mat_tent_radar_badge', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#252E38';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = 16;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 8;
        for (const frac of [0.16, 0.28]) {
            ctx2d.beginPath();
            ctx2d.arc(w * 0.5, h * 0.5, w * frac, 0, Math.PI * 2);
            ctx2d.stroke();
        }
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.12); ctx2d.lineTo(w * 0.5, h * 0.88);
        ctx2d.moveTo(w * 0.12, h * 0.5); ctx2d.lineTo(w * 0.88, h * 0.5);
        ctx2d.stroke();
        ctx2d.fillStyle = glowHex;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.64, h * 0.36, 18, 0, Math.PI * 2);
        ctx2d.fill();
    }, { width: 256, height: 256, roughness: 0.32, metalness: 0.14, clipCircle: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.olive_drab;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_tent_earth) matByName.mat_tent_earth.color.set(p.earth);
        if (matByName.mat_tent_wood) matByName.mat_tent_wood.color.set(p.wood);
        if (matByName.mat_tent_canvas) matByName.mat_tent_canvas.color.set(p.canvas);
        if (matByName.mat_tent_roof) matByName.mat_tent_roof.color.set(p.roof);
        if (matByName.mat_tent_trim) matByName.mat_tent_trim.color.set(p.trim);
        if (matByName.mat_tent_sandbag) matByName.mat_tent_sandbag.color.set(p.sandbag);
        if (matByName.mat_tent_flag) matByName.mat_tent_flag.color.set(p.flag);
        if (matByName.mat_tent_steel) matByName.mat_tent_steel.color.set(p.steel);
        if (matByName.mat_tent_brass) matByName.mat_tent_brass.color.set(p.brass);
        if (matByName.mat_tent_glow) {
            matByName.mat_tent_glow.color.set(g);
            setDayEmissive(matByName.mat_tent_glow, g, 0.22);
            setNightEmissive(matByName.mat_tent_glow, g, 1.45);
        }
    });

    // 1. Miniature Diorama Ground Plinth & Timber Duckboard Deck
    const plinth = markNamedPart(makeMesh('tent_ground_plinth', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.09 * S, 2, 2.35), matEarth));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const deckY = L.plinthH + L.deckH * 0.5 - 0.012 * S;
    const duckboard = markNamedPart(makeMesh('tent_duckboard_deck', makeRoundedBox(L.deckW, L.deckH, L.deckD, 0.03 * S, 2, 2.5), matWood));
    duckboard.position.set(0, deckY, -0.08 * S);
    animGroup.add(duckboard);

    const entryStep = makeMesh('tent_entry_step', makeRoundedBox(L.entryW + 0.56 * S, L.deckH + 0.02 * S, 0.72 * S, 0.025 * S, 2, 2.5), matWood);
    entryStep.position.set(0, L.plinthH + (L.deckH + 0.02 * S) * 0.5 - 0.012 * S, L.tentD * 0.5 + 0.36 * S);
    animGroup.add(entryStep);

    // 2. Primary Tapered Canvas Tent Body & Reinforced Mud Skirt
    const wallBaseY = L.plinthH + L.deckH - 0.025 * S;
    const tentWalls = markNamedPart(makeMesh('tent_canvas_walls', makeRoundedBox(L.tentW, L.wallH, L.tentD, 0.08 * S, 2, 2.35, L.wallTaper), matCanvas));
    tentWalls.position.set(0, wallBaseY + L.wallH * 0.5, 0);
    animGroup.add(tentWalls);

    const mudSkirt = makeMesh('tent_mud_skirt', makeRoundedBox(L.tentW + 0.08 * S, 0.34 * S, L.tentD + 0.08 * S, 0.045 * S, 2, 2.45), matTrim);
    mudSkirt.position.set(0, wallBaseY + 0.17 * S, 0);
    animGroup.add(mudSkirt);

    const cornerPostGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, L.wallH + 0.06 * S, 0.14 * S, 0.03 * S, 1, 2.5));
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const post = makeMesh(`tent_corner_pole_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, cornerPostGeo, matSteel);
            post.position.set(sx * (L.tentW * 0.48), wallBaseY + L.wallH * 0.5, sz * (L.tentD * 0.48));
            animGroup.add(post);
        }
    }
    cornerPostGeo.dispose();

    // 3. Flared Canvas Ridge Roof, Gable Ends & Top-Down Roof Details
    const roofBaseY = wallBaseY + L.wallH - 0.06 * S;
    const roofMesh = markNamedPart(makeMesh('tent_flared_roof', makeFlaredRoof(L.roofW, L.pitchH, L.roofD, L.roofThick, L.roofSag, { ridgeAxis: 'x' }), matRoof));
    roofMesh.position.set(0, roofBaseY, 0);
    animGroup.add(roofMesh);

    const ridgeBeam = makeMesh('tent_ridge_beam', bakeConvexEdgeHighlight(makeRoundedBox(L.roofW + 0.18 * S, 0.18 * S, 0.22 * S, 0.04 * S, 2, 2.5)), matTrim);
    ridgeBeam.position.set(0, roofBaseY + L.pitchH + 0.05 * S, 0);
    animGroup.add(ridgeBeam);

    const gHalfD = L.tentD * 0.46;
    const gablePts = [[-gHalfD, -0.02 * S]];
    for (let k = 0; k <= 8; k++) {
        const gz = -gHalfD + (k / 8) * gHalfD * 2;
        const gy = evalFlaredRoofY(L.tentW * 0.45, gz, L.roofW, L.pitchH, L.roofD, L.roofSag, 'x') + 0.03 * S;
        gablePts.push([gz, gy]);
    }
    gablePts.push([gHalfD, -0.02 * S]);
    const gableGeo = makeBeveledExtrude(gablePts, 0.16 * S, 0.02 * S, { axis: 'x', cornerRadius: 0.02 * S });
    for (const sgn of [-1, 1]) {
        const gable = makeMesh(`tent_gable_${sgn > 0 ? 'l' : 'r'}`, gableGeo, matCanvas);
        gable.position.set(sgn * (L.tentW * 0.44), roofBaseY, 0);
        animGroup.add(gable);
    }
    gableGeo.dispose();

    const ventGeo = makeLatheProfile([
        [0, 0], [L.rVent * 1.15, 0], [L.rVent * 0.85, 0.06 * S],
        [L.rVent * 0.72, 0.26 * S], [L.rVent * 1.25, 0.30 * S],
        [L.rVent * 1.25, 0.36 * S], [0, 0.40 * S]
    ], 12);
    for (const [vi, vx] of [[-L.tentW * 0.24], [L.tentW * 0.24]].map((arr, idx) => [idx + 1, arr[0]])) {
        const ventY = roofBaseY + evalFlaredRoofY(vx, -0.35 * S, L.roofW, L.pitchH, L.roofD, L.roofSag, 'x') - 0.02 * S;
        const vent = makeMesh(`tent_roof_vent_${vi}`, ventGeo, matSteel);
        vent.position.set(vx, ventY, -0.35 * S);
        animGroup.add(vent);
    }
    ventGeo.dispose();

    // Optional Raised Camo Sun-Fly Canopy (roofStyle === 'camo_canopy')
    if (roofStyle === 'camo_canopy') {
        const flyY = roofBaseY + L.pitchH + 0.48 * S;
        const flyW = L.roofW + 0.38 * S;
        const flyD = L.roofD + 0.28 * S;
        const flyCanopy = markNamedPart(makeMesh('tent_camo_sunfly', makeFlaredRoof(flyW, 0.56 * S, flyD, 0.08 * S, 0.06 * S, { ridgeAxis: 'x' }), matTrim));
        flyCanopy.position.set(0, flyY - 0.34 * S, 0);
        animGroup.add(flyCanopy);
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const px = sx * (L.tentW * 0.48);
                const pz = sz * (L.tentD * 0.48);
                makeStrutBetween(
                    `sunfly_riser_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`,
                    [px, wallBaseY + L.wallH - 0.05 * S, pz],
                    [sx * (flyW * 0.46), flyY - 0.26 * S, sz * (flyD * 0.45)],
                    0.04 * S, matSteel, { parent: animGroup, embed: 0.03 * S }
                );
            }
        }
    }

    // 4. Front Recessed Vestibule, Tactical Map Table, Rolled Flaps & Entrance Awning
    const entryZ = L.tentD * 0.5 + 0.05 * S;
    const entryFrame = markNamedPart(makeMesh('tent_entry_vestibule', makeRecessedPanel(L.entryW, L.entryH, L.entryD, 0.11 * S, 0.24 * S, 0.022 * S), matTrim));
    entryFrame.position.set(0, wallBaseY + L.entryH * 0.5, entryZ);
    animGroup.add(entryFrame);

    const interiorGlow = makeMesh('tent_interior_glow', makeRoundedBox(L.entryW - 0.26 * S, L.entryH - 0.24 * S, 0.04 * S, 0.01 * S, 1, 2.5), matGlow, false);
    interiorGlow.position.set(0, wallBaseY + L.entryH * 0.5, entryZ - 0.05 * S);
    animGroup.add(interiorGlow);

    const mapBase = makeMesh('tent_holo_table_base', makeRoundedBox(0.56 * S, 0.52 * S, 0.16 * S, 0.025 * S, 1, 2.5), matSteel);
    mapBase.position.set(0, wallBaseY + 0.28 * S, entryZ + 0.01 * S);
    const mapTop = makeMesh('tent_holo_table_top', makeRoundedBox(0.72 * S, 0.08 * S, 0.22 * S, 0.02 * S, 1, 2.5), matGlow, false);
    mapTop.position.set(0, wallBaseY + 0.56 * S, entryZ + 0.02 * S);
    animGroup.add(mapBase, mapTop);

    const flapGeo = makeLatheProfile([
        [0, 0], [L.rFlap * 0.92, 0.02 * S], [L.rFlap, 0.20 * S],
        [L.rFlap * 0.95, L.entryH * 0.5], [L.rFlap, L.entryH - 0.18 * S],
        [L.rFlap * 0.88, L.entryH - 0.02 * S], [0, L.entryH]
    ], 10);
    const strapGeo = makeRoundedBox(L.rFlap * 2.25, 0.07 * S, L.rFlap * 2.25, 0.015 * S, 1, 2.5);
    for (const sgn of [-1, 1]) {
        const fx = sgn * (L.entryW * 0.5 + L.rFlap * 0.45);
        const flap = makeMesh(`tent_rolled_flap_${sgn > 0 ? 'l' : 'r'}`, flapGeo, matRoof);
        flap.position.set(fx, wallBaseY + 0.02 * S, entryZ + 0.10 * S);
        animGroup.add(flap);
        for (const sy of [0.46 * S, 1.18 * S]) {
            const strap = makeMesh(`tent_flap_strap_${sgn > 0 ? 'l' : 'r'}_${sy > 0.8 * S ? 't' : 'b'}`, strapGeo, matBrass);
            strap.position.set(fx, wallBaseY + sy, entryZ + 0.10 * S);
            animGroup.add(strap);
        }
    }
    flapGeo.dispose();
    strapGeo.dispose();

    const awningW = L.entryW + 0.78 * S;
    const awningD = 1.05 * S;
    const awningY = wallBaseY + L.entryH + 0.22 * S;
    const entryAwning = markNamedPart(makeMesh('tent_entry_awning', makeRoundedBox(awningW, 0.12 * S, awningD, 0.03 * S, 2, 2.4), matRoof));
    entryAwning.position.set(0, awningY, entryZ + awningD * 0.44);
    entryAwning.rotation.x = 0.20;
    animGroup.add(entryAwning);

    const signBoard = makeMesh('tent_hq_header_plate', makeRoundedBox(1.18 * S, 0.42 * S, 0.08 * S, 0.018 * S, 2, 2.5), matTrim);
    signBoard.position.set(0, awningY + 0.20 * S, entryZ + awningD * 0.76);
    animGroup.add(signBoard);
    mountSurfaceDecal('tent_hq_stencil_decal', signBoard, hqDecalMat, [1.08 * S, 0.36 * S], {
        face: '+z', surfaceOffset: 0.006 * S, parent: animGroup
    });

    for (const sgn of [-1, 1]) {
        const px = sgn * (awningW * 0.44);
        makeStrutBetween(
            `awning_pole_${sgn > 0 ? 'l' : 'r'}`,
            [px, L.plinthH + L.deckH - 0.02 * S, entryZ + awningD * 0.82],
            [px, awningY - 0.08 * S, entryZ + awningD * 0.82],
            0.038 * S, matSteel, { parent: animGroup, embed: 0.03 * S }
        );
    }

    // 5. Side & Back Recessed Tactical Windows + Roll-Up Shutters (4-View Detail)
    const winFrameGeo = makeRecessedPanel(0.86 * S, 0.68 * S, 0.18 * S, 0.08 * S, 0.10 * S, 0.016 * S);
    const winGlassGeo = makeRoundedBox(0.66 * S, 0.48 * S, 0.04 * S, 0.01 * S, 1, 2.5);
    const shutterGeo = makeRoundedBox(0.94 * S, 0.14 * S, 0.18 * S, 0.035 * S, 1, 2.4);
    const winY = wallBaseY + 1.18 * S;
    const taperWin = 1 - (1 - L.wallTaper) * ((winY - wallBaseY) / L.wallH);
    const slopeZ = Math.atan2(L.tentD * 0.5 * (1 - L.wallTaper), L.wallH);
    const slopeX = Math.atan2(L.tentW * 0.5 * (1 - L.wallTaper), L.wallH);
    const winPlacements = [
        [1, L.tentW * 0.5 * taperWin + 0.02 * S, 0.12 * S, Math.PI * 0.5, -slopeX],
        [2, -(L.tentW * 0.5 * taperWin + 0.02 * S), 0.12 * S, -Math.PI * 0.5, -slopeX],
        [3, -0.75 * S, -(L.tentD * 0.5 * taperWin + 0.02 * S), Math.PI, -slopeZ],
        [4, 0.75 * S, -(L.tentD * 0.5 * taperWin + 0.02 * S), Math.PI, -slopeZ]
    ];
    for (const [wi, wx, wz, ry, tilt] of winPlacements) {
        const wf = makeMesh(`tent_window_frame_${wi}`, winFrameGeo, matTrim);
        wf.position.set(wx, winY, wz);
        wf.rotation.set(0, ry, 0);
        wf.rotateX(tilt);
        const wg = makeMesh(`tent_window_glow_${wi}`, winGlassGeo, matGlow, false);
        wg.position.set(wx + Math.sin(ry) * 0.02 * S, winY, wz + Math.cos(ry) * 0.02 * S);
        wg.rotation.set(0, ry, 0);
        wg.rotateX(tilt);
        const sh = makeMesh(`tent_window_shutter_${wi}`, shutterGeo, matRoof);
        sh.position.set(wx + Math.sin(ry) * 0.06 * S, winY + 0.39 * S, wz + Math.cos(ry) * 0.06 * S);
        sh.rotation.y = ry;
        animGroup.add(wf, wg, sh);
    }
    winFrameGeo.dispose();
    winGlassGeo.dispose();
    shutterGeo.dispose();

    // 6. Guy-Lines & Anchored Tent Stakes (Strictly Clamped Inside Plinth)
    const stakeGeo = makeLatheProfile([
        [0, 0], [L.rStake * 0.5, 0.04 * S], [L.rStake, 0.24 * S], [L.rStake * 1.45, 0.28 * S], [0, 0.30 * S]
    ], 8);
    const stakeXMax = L.plinthW * 0.5 - 0.24 * S;
    const stakeZMax = L.plinthD * 0.5 - 0.24 * S;
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const stX = sx * Math.min(L.roofW * 0.5 + 0.24 * S, stakeXMax);
            const stZ = sz * Math.min(L.roofD * 0.5 + 0.16 * S, stakeZMax);
            const stake = makeMesh(`tent_stake_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, stakeGeo, matSteel);
            stake.position.set(stX, L.plinthH - 0.04 * S, stZ);
            stake.rotation.z = -sx * 0.22;
            stake.rotation.x = sz * 0.18;
            animGroup.add(stake);
            makeStrutBetween(
                `tent_guyline_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`,
                [sx * (L.roofW * 0.48), roofBaseY + 0.02 * S, sz * (L.roofD * 0.46)],
                [stX, L.plinthH + 0.18 * S, stZ],
                0.014 * S, matTrim, { parent: animGroup, embed: 0.02 * S }
            );
        }
    }
    stakeGeo.dispose();

    // 7. Hero Asymmetric Accent: Front-Left Faction Flagpole + Skinned Waving Pennant
    const flagPoleX = Math.min(L.tentW * 0.5 + 0.38 * S, L.plinthW * 0.5 - 0.32 * S);
    const flagPoleZ = Math.min(L.tentD * 0.5 + 0.42 * S, L.plinthD * 0.5 - 0.32 * S);
    const poleBase = makeMesh('flagpole_base', makeRoundedBox(0.32 * S, 0.14 * S, 0.32 * S, 0.03 * S, 2, 2.5), matSteel);
    poleBase.position.set(flagPoleX, L.plinthH + 0.05 * S, flagPoleZ);
    animGroup.add(poleBase);

    const poleGeo = makeLatheProfile([
        [0, 0], [L.rPole * 1.15, 0], [L.rPole, 0.35 * S], [L.rPole * 0.68, L.flagPoleH], [0, L.flagPoleH]
    ], 10);
    const flagpole = markNamedPart(makeMesh('tent_flagpole', poleGeo, matSteel));
    flagpole.position.set(flagPoleX, L.plinthH + 0.06 * S, flagPoleZ);
    animGroup.add(flagpole);

    const finialGeo = makeLatheProfile([
        [0, 0], [L.rPole * 1.45, 0.04 * S], [L.rPole * 1.75, 0.10 * S], [L.rPole * 1.25, 0.16 * S], [0, 0.20 * S]
    ], 10);
    const finial = makeMesh('flagpole_finial', finialGeo, matBrass);
    finial.position.set(flagPoleX, L.plinthH + L.flagPoleH + 0.04 * S, flagPoleZ);
    animGroup.add(finial);

    const flagPivot = mountPivotAtLocal('flag_pivot', animGroup, [flagPoleX + L.rPole * 0.5, L.plinthH + L.flagPoleH - L.flagH * 0.52, flagPoleZ], {
        role: 'flag_wave', kind: 'rigid_pivot', axes: ['y'], limitsDeg: { y: [-35, 35] },
        idleMotion: { swayAmpDeg: 10, swayHz: 0.75 }
    });
    const flagGeo = makeSubdividedSheet(L.flagW, L.flagH, 0.018 * S, {
        segX: 10, segY: 4, topWidthRatio: 1.0, bottomWidthRatio: 0.88,
        curveZ: 0.08 * S, pleatAmp: 0.035 * S, pleatCount: 2.5, centered: true
    });
    flagGeo.translate(L.flagW * 0.5, 0, 0);
    const flagRig = bindAutoSkinByAxis('tent_faction_flag', flagGeo, matFlag, {
        boneCount: 3, bonePrefix: 'flag', axis: 'x', pinRoot: true, parent: flagPivot
    });
    flagRig.mesh.receiveShadow = false;

    // 8. Optional Perimeter Sandbags, Rear-Right Field Generator + Rotating Radar Dish, and Rear-Left Supply Crates
    if (hasCommsAndSandbags) {
        const bagGeo = makeSmoothBlob(0.24 * S, { wSeg: 10, hSeg: 7, amp: 0.08, scaleX: 1.55, scaleY: 0.58, scaleZ: 0.85 });
        const sbZFront = Math.min(L.tentD * 0.5 + 0.62 * S, L.plinthD * 0.5 - 0.28 * S);
        const sbXRight = -Math.min(L.tentW * 0.34, L.plinthW * 0.5 - 0.85 * S);
        const bagSpots = [
            [sbXRight - 0.42 * S, 0, sbZFront, 0.14],
            [sbXRight, 0, sbZFront + 0.04 * S, -0.04],
            [sbXRight + 0.42 * S, 0, sbZFront - 0.02 * S, -0.18],
            [sbXRight - 0.22 * S, 1, sbZFront + 0.02 * S, 0.08],
            [sbXRight + 0.20 * S, 1, sbZFront + 0.01 * S, -0.10]
        ];
        for (const [bi, [bx, tier, bz, yaw]] of bagSpots.entries()) {
            const bag = makeMesh(`tent_sandbag_${bi + 1}`, bagGeo, matSandbag);
            bag.position.set(bx, L.plinthH + 0.11 * S + tier * 0.20 * S, bz);
            bag.rotation.set((rand() - 0.5) * 0.05, yaw, (rand() - 0.5) * 0.05);
            animGroup.add(bag);
        }
        bagGeo.dispose();

        // Rear-Right Tactical Field Generator & Comms Radar Mast
        const genX = -Math.min(L.tentW * 0.5 + 0.22 * S, L.plinthW * 0.5 - 0.52 * S);
        const genZ = -Math.min(L.tentD * 0.5 - 0.18 * S, L.plinthD * 0.5 - 0.65 * S);
        const genBody = markNamedPart(makeMesh('tent_field_generator', makeRoundedBox(0.76 * S, 0.72 * S, 0.92 * S, 0.05 * S, 2, 2.4), matSteel));
        genBody.position.set(genX, L.plinthH + 0.34 * S, genZ);
        animGroup.add(genBody);

        const genGrille = makeMesh('tent_gen_grille', makeRecessedPanel(0.56 * S, 0.44 * S, 0.10 * S, 0.06 * S, 0.06 * S, 0.014 * S), matTrim);
        genGrille.position.set(genX, L.plinthH + 0.36 * S, genZ + 0.44 * S);
        animGroup.add(genGrille);

        const genLed = makeMesh('tent_gen_beacon', makeRoundedBox(0.14 * S, 0.10 * S, 0.14 * S, 0.025 * S, 1, 2.4), matGlow, false);
        genLed.position.set(genX - 0.20 * S, L.plinthH + 0.74 * S, genZ + 0.26 * S);
        animGroup.add(genLed);

        const mastH = 1.65 * S;
        const mastGeo = makeLatheProfile([[0, 0], [0.065 * S, 0], [0.05 * S, mastH], [0, mastH]], 8);
        const commsMast = makeMesh('tent_comms_mast', mastGeo, matSteel);
        commsMast.position.set(genX + 0.12 * S, L.plinthH + 0.68 * S, genZ - 0.12 * S);
        animGroup.add(commsMast);

        const radarPivot = mountPivotAtLocal('radar_pivot', animGroup, [genX + 0.12 * S, L.plinthH + 0.68 * S + mastH, genZ - 0.12 * S], {
            role: 'radar_spinner', kind: 'rigid_pivot', axes: ['y'], limitsDeg: { y: [-360, 360] },
            idleMotion: { spinRpm: 14, spinAxis: 'y' }
        });
        const dishHub = makeMesh('radar_dish_hub', makeRoundedBox(0.20 * S, 0.18 * S, 0.22 * S, 0.03 * S, 1, 2.4), matTrim);
        radarPivot.add(dishHub);

        const dishGeo = makeLatheProfile([
            [0, 0], [L.rDish * 0.55, 0.05 * S], [L.rDish, 0.18 * S],
            [L.rDish, 0.22 * S], [L.rDish * 0.52, 0.10 * S], [0, 0.05 * S]
        ], 14);
        const radarDish = markNamedPart(makeMesh('tent_radar_dish', dishGeo, matBrass));
        radarDish.position.set(0, 0.06 * S, 0.08 * S);
        radarDish.rotation.x = Math.PI * 0.36;
        radarPivot.add(radarDish);

        makeStrutBetween('radar_feedhorn_strut', [0, 0.08 * S, 0.12 * S], [0, 0.22 * S, 0.42 * S], 0.022 * S, matSteel, { parent: radarPivot, embed: 0.02 * S });
        const feedTip = makeMesh('radar_feedhorn_tip', makeRoundedBox(0.08 * S, 0.08 * S, 0.08 * S, 0.02 * S, 1, 2.4), matGlow, false);
        feedTip.position.set(0, 0.22 * S, 0.42 * S);
        radarPivot.add(feedTip);

        // Rear-Left Tactical Supply Crates + Circular Radar Emblem
        const crateX = Math.min(L.tentW * 0.5 + 0.18 * S, L.plinthW * 0.5 - 0.50 * S);
        const crateZ = -Math.min(L.tentD * 0.5 - 0.12 * S, L.plinthD * 0.5 - 0.60 * S);
        const crateLarge = markNamedPart(makeMesh('tent_supply_crate_lg', makeRoundedBox(0.74 * S, 0.56 * S, 0.74 * S, 0.04 * S, 2, 2.4), matWood));
        crateLarge.position.set(crateX, L.plinthH + 0.26 * S, crateZ);
        crateLarge.rotation.y = 0.12;
        const crateBand = makeMesh('tent_supply_crate_band', makeRoundedBox(0.78 * S, 0.09 * S, 0.78 * S, 0.02 * S, 1, 2.5), matSteel);
        crateBand.position.set(crateX, L.plinthH + 0.26 * S, crateZ);
        crateBand.rotation.y = 0.12;
        const crateSmall = makeMesh('tent_supply_crate_sm', makeRoundedBox(0.46 * S, 0.36 * S, 0.46 * S, 0.035 * S, 2, 2.4), matTrim);
        crateSmall.position.set(crateX - 0.04 * S, L.plinthH + 0.54 * S + 0.16 * S, crateZ + 0.02 * S);
        crateSmall.rotation.y = -0.24;
        animGroup.add(crateLarge, crateBand, crateSmall);

        mountSurfaceDecal('tent_crate_radar_emblem', crateSmall, radarBadgeMat, [0.34 * S, 0.34 * S], {
            face: '+y', shape: 'circle', surfaceOffset: 0.005 * S, parent: animGroup
        });
    }

    // 9. Standard Building Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [0, L.plinthH + L.deckH, L.tentD * 0.5 + 0.62 * S], [0, 0, 0], {
        accepts: ['prop_small', 'vfx_status']
    });
    addSocket('roof_mount', animGroup, [0, roofBaseY + L.pitchH + (roofStyle === 'camo_canopy' ? 0.80 : 0.16) * S, 0], [0, 0, 0], {
        accepts: ['prop_small', 'vfx_status']
    });

    addAutoCollider([plinth, tentWalls], { name: 'col_tent_base', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(roofMesh, { name: 'col_tent_roof', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}