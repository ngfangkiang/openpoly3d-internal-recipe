// Asset: frozen_ice_wall | Pack: dungeon_module | OpenPoly3D V1.0 Recipe
// Archetype: modular_2m_kit (2.000m locked grid, static_diorama, seamless X-mating)
// Features: 3-tier glacier masonry, recessed rune alcove, rear buttresses, toggleable crystal spires & frost sconces

export const meta = {
    id: 'frozen_ice_wall',
    name: 'Frozen Ice Wall',
    pack: 'dungeon_module',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'tiling_wall', 'elemental_barrier'],
    sceneTags: ['ice', 'frozen', 'wall', 'modular', 'dungeon', 'arctic', 'crystal', 'fantasy'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'glacier_cyan', options: ['glacier_cyan', 'deep_frost', 'aurora_violet'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 3.0, min: 2.6, max: 3.4, step: 0.2 },
        wallThickness: { type: 'number', group: 'proportion', default: 0.38, min: 0.32, max: 0.48, step: 0.04 },
        hasCrystalSpikes: { type: 'boolean', group: 'structure', default: true },
        hasRuneBrazier: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Glacier Bastion Wall', values: { colorway: 'glacier_cyan', accentColor: '', wallHeight: 3.0, wallThickness: 0.38, hasCrystalSpikes: true, hasRuneBrazier: true, nightMode: false } },
        compact_min: { label: 'Low Smooth Ice Wall', values: { colorway: 'glacier_cyan', accentColor: '', wallHeight: 2.6, wallThickness: 0.32, hasCrystalSpikes: false, hasRuneBrazier: false, nightMode: false } },
        grand_max: { label: 'Fortified Deep-Frost Wall', values: { colorway: 'deep_frost', accentColor: '', wallHeight: 3.4, wallThickness: 0.48, hasCrystalSpikes: true, hasRuneBrazier: true, nightMode: false } },
        night_or_state: { label: 'Moonlit Frost Runes', values: { colorway: 'deep_frost', accentColor: '#00E5FF', wallHeight: 3.0, wallThickness: 0.40, hasCrystalSpikes: true, hasRuneBrazier: true, nightMode: true } },
        alt_silhouette: { label: 'Aurora Crystal Ridge', values: { colorway: 'aurora_violet', accentColor: '#7C4DFF', wallHeight: 3.2, wallThickness: 0.36, hasCrystalSpikes: true, hasRuneBrazier: false, nightMode: false } }
    },
    relatedAssets: ['frozen_ice_arch_gate', 'glacier_crystal_pillar', 'frost_rune_brazier', 'ice_spike_barricade'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, rand, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeStrutBetween, makeRoundedBox, makeRecessedPanel,
        makeBeveledExtrude, makeSmoothBlob, makeLatheProfile, makeFaceted,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['glacier_cyan', 'deep_frost', 'aurora_violet'], 'glacier_cyan');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 2.6, 3.4, 3.0);
    const wallThickness = clamp(options.wallThickness, 0.32, 0.48, 0.38);
    const hasCrystalSpikes = options.hasCrystalSpikes !== undefined ? Boolean(options.hasCrystalSpikes) : true;
    const hasRuneBrazier = options.hasRuneBrazier !== undefined ? Boolean(options.hasRuneBrazier) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, wallHeight, wallThickness, hasCrystalSpikes, hasRuneBrazier, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        glacier_cyan: { ice: '#8ED8F0', crystal: '#B8F0FF', stone: '#4D5D6E', snow: '#EEF6FC', iron: '#343D48', rune: '#00E5FF' },
        deep_frost: { ice: '#5BA3C8', crystal: '#8AD8FF', stone: '#364352', snow: '#DCEAF5', iron: '#2A313B', rune: '#38D9FF' },
        aurora_violet: { ice: '#83B4E8', crystal: '#C9B8FF', stone: '#484863', snow: '#ECEEFF', iron: '#353445', rune: '#9D6BFF' }
    };
    const pal = PALETTES[colorway] || PALETTES.glacier_cyan;
    const runeHex = resolveHex(accentColor, pal.rune);

    const dadoH = 0.46;
    const corniceH = 0.24;
    const shaftH = wallHeight - dadoH - corniceH;
    const L = strictLayout({
        wallW: 2.0,
        wallH: wallHeight,
        wallD: wallThickness,
        dadoH,
        corniceH,
        shaftH,
        shaftCenterY: dadoH + shaftH * 0.5,
        alcoveW: 0.84,
        alcoveH: Math.min(1.48, shaftH - 0.28),
        alcoveY: dadoH + shaftH * 0.5,
        alcoveD: 0.11,
        alcoveRecess: 0.07,
        pilasterX: 0.74,
        buttressX: 0.62,
        smoothness: roleProfile.smoothness || 2.5
    });

    const matIceCore = makeMat('mat_ice_core', 'stone_mineral', {
        color: pal.ice, roughness: 0.24, metalness: 0.08,
        hdrClearcoat: 0.65, hdrClearcoatRoughness: 0.14,
        aoMode: 'cool', aoYRange: [0, L.wallH], microKind: 'stone'
    });
    const matFrostStone = makeMat('mat_frost_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02,
        aoMode: 'cool', aoYRange: [0, L.wallH], microKind: 'stone', weathering: 'subtle'
    });
    const matSnow = makeMat('mat_snow_drift', 'primary_surface', {
        color: pal.snow, roughness: 0.90, metalness: 0.0,
        aoMode: 'cool', aoYRange: [0, L.wallH]
    });
    const matIron = makeMat('mat_iron_brace', 'metal_hardware', {
        color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88, microKind: 'metal'
    });
    const matCrystal = makeMat('mat_ice_crystal', 'glass_clear', {
        color: pal.crystal, roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.84, depthWrite: false, side: THREE.FrontSide,
        hdrClearcoat: 0.85, hdrClearcoatRoughness: 0.08
    });
    const matRune = makeMat('mat_frost_rune', 'emissive_core', {
        color: runeHex, roughness: 0.12, metalness: 0.06,
        emissive: runeHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: runeHex, dayEmissiveIntensity: 0.28,
        nightEmissive: runeHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matRuneDecal = makeCanvasDecal('mat_rune_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rOuter = w * 0.38;
        ctx.strokeStyle = runeHex;
        ctx.lineWidth = 10;
        ctx.beginPath();
        ctx.arc(cx, cy, rOuter, 0, Math.PI * 2);
        ctx.stroke();

        ctx.lineWidth = 6;
        ctx.beginPath();
        ctx.arc(cx, cy, rOuter * 0.72, 0, Math.PI * 2);
        ctx.stroke();

        for (let i = 0; i < 6; i++) {
            const ang = (i * Math.PI) / 3 - Math.PI * 0.5;
            const x2 = cx + Math.cos(ang) * rOuter * 0.94;
            const y2 = cy + Math.sin(ang) * rOuter * 0.94;
            ctx.beginPath();
            ctx.moveTo(cx, cy);
            ctx.lineTo(x2, y2);
            ctx.stroke();

            const bx = cx + Math.cos(ang) * rOuter * 0.58;
            const by = cy + Math.sin(ang) * rOuter * 0.58;
            for (const s of [-1, 1]) {
                const ba = ang + s * 0.58;
                ctx.beginPath();
                ctx.moveTo(bx, by);
                ctx.lineTo(bx + Math.cos(ba) * rOuter * 0.22, by + Math.sin(ba) * rOuter * 0.22);
                ctx.stroke();
            }
        }
        ctx.fillStyle = '#E8FAFF';
        ctx.beginPath();
        ctx.arc(cx, cy, rOuter * 0.14, 0, Math.PI * 2);
        ctx.fill();
    }, {
        size: 512, roughness: 0.16, metalness: 0.05, alphaTest: 0.2,
        dayEmissive: runeHex, dayEmissiveIntensity: 0.25,
        nightEmissive: runeHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.glacier_cyan;
        const r = rHex(applied.accentColor, p.rune);
        if (matByName.mat_ice_core) matByName.mat_ice_core.color.set(p.ice);
        if (matByName.mat_ice_crystal) matByName.mat_ice_crystal.color.set(p.crystal);
        if (matByName.mat_frost_stone) matByName.mat_frost_stone.color.set(p.stone);
        if (matByName.mat_snow_drift) matByName.mat_snow_drift.color.set(p.snow);
        if (matByName.mat_iron_brace) matByName.mat_iron_brace.color.set(p.iron);
        if (matByName.mat_frost_rune) {
            matByName.mat_frost_rune.color.set(r);
            setDayEmissive(matByName.mat_frost_rune, r, 0.28);
            setNightEmissive(matByName.mat_frost_rune, r, 1.55);
        }
        if (matByName.mat_rune_decal) {
            setDayEmissive(matByName.mat_rune_decal, r, 0.25);
            setNightEmissive(matByName.mat_rune_decal, r, 1.45);
        }
    });

    const dadoBase = markNamedPart(makeMesh('wall_dado_base', makeRoundedBox(L.wallW, L.dadoH, L.wallD + 0.08, 0.016, { segments: 1, smoothness: L.smoothness, flatAxes: ['x'] }), matFrostStone));
    dadoBase.position.set(0, L.dadoH * 0.5, 0);
    animGroup.add(dadoBase);

    const iceShaft = markNamedPart(makeMesh('wall_ice_shaft', makeRoundedBox(L.wallW, L.shaftH, L.wallD, 0.014, { segments: 1, smoothness: L.smoothness, flatAxes: ['x'] }), matIceCore));
    iceShaft.position.set(0, L.shaftCenterY, 0);
    animGroup.add(iceShaft);

    const corniceCap = markNamedPart(makeMesh('wall_cornice_cap', makeRoundedBox(L.wallW, L.corniceH, L.wallD + 0.08, 0.018, { segments: 1, smoothness: L.smoothness, flatAxes: ['x'] }), matFrostStone));
    corniceCap.position.set(0, L.wallH - L.corniceH * 0.5, 0);
    animGroup.add(corniceCap);

    const ledgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(1.88, 0.06, 0.05, 0.012, 1, 2.5));
    for (const sgn of [-1, 1]) {
        const ledge = makeMesh(`wall_dado_ledge_${sgn > 0 ? 'f' : 'b'}`, ledgeGeo, matSnow);
        ledge.position.set(0, L.dadoH + 0.02, sgn * (L.wallD * 0.5 + 0.025));
        animGroup.add(ledge);
    }
    ledgeGeo.dispose();

    const pilasterGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.22, L.shaftH + 0.04, L.wallD + 0.11, 0.016, 1, 2.6));
    const pilCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.26, 0.10, L.wallD + 0.14, 0.014, 1, 2.5));
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const pil = markNamedPart(makeMesh(`wall_pilaster_${tag}`, pilasterGeo, matFrostStone));
        pil.position.set(sgn * L.pilasterX, L.shaftCenterY, 0);
        const cap = makeMesh(`wall_pilaster_cap_${tag}`, pilCapGeo, matFrostStone);
        cap.position.set(sgn * L.pilasterX, L.wallH - L.corniceH - 0.04, 0);
        animGroup.add(pil, cap);
    }
    pilasterGeo.dispose();
    pilCapGeo.dispose();

    const frontAlcove = markNamedPart(makeMesh('wall_front_alcove', makeRecessedPanel(L.alcoveW, L.alcoveH, L.alcoveD, 0.075, L.alcoveRecess, 0.012, { face: '+z' }), matFrostStone));
    frontAlcove.position.set(0, L.alcoveY, L.wallD * 0.5 + 0.030);
    animGroup.add(frontAlcove);

    const tabletW = L.alcoveW - 0.24;
    const tabletH = L.alcoveH - 0.24;
    const runeTablet = markNamedPart(makeMesh('wall_rune_tablet', bakeConvexEdgeHighlight(makeRoundedBox(tabletW, tabletH, 0.042, 0.010, 1, 2.5)), matIceCore));
    runeTablet.position.set(0, L.alcoveY, L.wallD * 0.5 + 0.029);
    animGroup.add(runeTablet);

    const decalSide = Math.min(tabletW, tabletH) * 0.78;
    mountSurfaceDecal('wall_rune_decal', runeTablet, matRuneDecal, [decalSide, decalSide], { face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto' });

    const keystoneGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([[-0.13, 0.11], [0.13, 0.11], [0.085, -0.11], [-0.085, -0.11]], 0.11, 0.012, { axis: 'z', cornerRadius: 0.010 }));
    const keystone = markNamedPart(makeMesh('wall_keystone_arch', keystoneGeo, matFrostStone));
    keystone.position.set(0, L.alcoveY + L.alcoveH * 0.5 + 0.02, L.wallD * 0.5 + 0.045);
    animGroup.add(keystone);
    keystoneGeo.dispose();

    const rearPanel = markNamedPart(makeMesh('wall_rear_panel', makeRecessedPanel(0.76, L.alcoveH * 0.84, 0.10, 0.07, 0.06, 0.010, { face: '-z' }), matFrostStone));
    rearPanel.position.set(0, L.alcoveY, -(L.wallD * 0.5 + 0.026));
    animGroup.add(rearPanel);

    const buttressH = L.dadoH + L.shaftH * 0.76;
    const buttressGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18, buttressH, 0.16, 0.014, { segments: 1, smoothness: 2.5, taper: 0.72 }));
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const buttress = markNamedPart(makeMesh(`wall_buttress_${tag}`, buttressGeo, matFrostStone));
        buttress.position.set(sgn * L.buttressX, buttressH * 0.5, -(L.wallD * 0.5 + 0.055));
        animGroup.add(buttress);
    }
    buttressGeo.dispose();

    const rearTie = makeStrutBetween('wall_rear_tie_bar', [-L.buttressX, L.alcoveY + 0.24, -(L.wallD * 0.5 + 0.09)], [L.buttressX, L.alcoveY + 0.24, -(L.wallD * 0.5 + 0.09)], 0.022, matIron, { embed: 0.02, radialSeg: 8, parent: animGroup });
    markNamedPart(rearTie);

    const ironBandGeo = bakeConvexEdgeHighlight(makeRoundedBox(1.72, 0.055, 0.036, 0.008, 1, 2.6));
    const frontBand = makeMesh('wall_iron_band_f', ironBandGeo, matIron);
    frontBand.position.set(0, L.dadoH + 0.11, L.wallD * 0.5 + 0.012);
    const backBand = makeMesh('wall_iron_band_b', ironBandGeo, matIron);
    backBand.position.set(0, L.dadoH + 0.11, -(L.wallD * 0.5 + 0.012));
    animGroup.add(frontBand, backBand);
    ironBandGeo.dispose();

    const rRivet = 0.018;
    const rivetGeo = new THREE.SphereGeometry(rRivet, 8, 6);
    for (const [idx, rx] of [-0.74, -0.44, 0.44, 0.74].entries()) {
        const rv = makeMesh(`wall_iron_rivet_${idx + 1}`, rivetGeo, matIron);
        rv.position.set(rx, L.dadoH + 0.11, L.wallD * 0.5 + 0.030);
        animGroup.add(rv);
    }
    rivetGeo.dispose();

    const ashlarSpecs = [
        [-0.52, L.dadoH + 0.42, L.wallD * 0.5 + 0.006, 0.26, 0.15],
        [0.54, L.dadoH + 0.78, L.wallD * 0.5 + 0.006, 0.24, 0.14],
        [-0.50, L.wallH - L.corniceH - 0.26, L.wallD * 0.5 + 0.006, 0.28, 0.14],
        [0.50, L.wallH - L.corniceH - 0.34, -(L.wallD * 0.5 + 0.006), 0.26, 0.15],
        [-0.48, L.dadoH + 0.62, -(L.wallD * 0.5 + 0.006), 0.24, 0.16],
        [0.02, L.dadoH + 0.26, -(L.wallD * 0.5 + 0.006), 0.32, 0.14]
    ];
    for (let i = 0; i < ashlarSpecs.length; i++) {
        const [ax, ay, az, aw, ah] = ashlarSpecs[i];
        const blkGeo = bakeConvexEdgeHighlight(makeFaceted(makeRoundedBox(aw, ah, 0.032, 0.008, 1, 2.4)));
        const blk = makeMesh(`wall_ice_block_${i + 1}`, blkGeo, matIceCore);
        blk.position.set(ax, ay, az);
        blk.rotation.z = (rand() - 0.5) * 0.06;
        animGroup.add(blk);
        blkGeo.dispose();
    }

    const driftSpecs = [
        [-0.56, L.wallH + 0.012, 0.04, 0.32, 0.065, L.wallD * 0.46],
        [0.12, L.wallH + 0.016, -0.02, 0.44, 0.075, L.wallD * 0.50],
        [0.64, L.wallH + 0.010, 0.03, 0.26, 0.060, L.wallD * 0.44]
    ];
    for (let i = 0; i < driftSpecs.length; i++) {
        const [dx, dy, dz, sx, sy, sz] = driftSpecs[i];
        const drift = makeMesh(`wall_snow_drift_${i + 1}`, makeSmoothBlob(1.0, { wSeg: 10, hSeg: 7, amp: 0.14, freq: 2.2, scaleX: sx, scaleY: sy, scaleZ: sz, seed: 41 + i * 7 }), matSnow);
        drift.position.set(dx, dy, dz);
        animGroup.add(drift);
    }

    const makeCrystalSpireGeo = (rBase, hTotal) => {
        const lathe = makeLatheProfile([
            [0, 0],
            [rBase * 0.92, 0.02],
            [rBase, hTotal * 0.28],
            [rBase * 0.76, hTotal * 0.72],
            [rBase * 0.24, hTotal * 0.94],
            [0, hTotal]
        ], 6);
        return bakeConvexEdgeHighlight(makeFaceted(lathe), 0.14, 0.55);
    };

    if (hasCrystalSpikes) {
        const crownSpikes = [
            [-0.78, 0.03, 0.085, 0.46, 0.08, 0.14],
            [-0.58, -0.04, 0.115, 0.72, -0.06, 0.08],
            [-0.24, 0.05, 0.090, 0.50, 0.09, -0.05],
            [0.08, -0.02, 0.130, 0.84, -0.05, -0.09],
            [0.36, 0.04, 0.100, 0.58, 0.07, -0.14],
            [0.64, -0.03, 0.110, 0.66, -0.08, -0.10],
            [0.80, 0.02, 0.075, 0.40, 0.05, -0.18]
        ];
        for (let i = 0; i < crownSpikes.length; i++) {
            const [sx, sz, rSpike, hSpike, rx, rz] = crownSpikes[i];
            const spGeo = makeCrystalSpireGeo(rSpike, hSpike);
            const sp = markNamedPart(makeMesh(`ice_crown_spire_${i + 1}`, spGeo, matCrystal));
            sp.position.set(sx, L.wallH - 0.06, sz);
            sp.rotation.set(rx, rand() * Math.PI, rz);
            animGroup.add(sp);
            spGeo.dispose();
        }

        const baseSpikes = [
            [-0.82, L.wallD * 0.5 + 0.03, 0.068, 0.34, 0.26, 0.14],
            [0.82, L.wallD * 0.5 + 0.03, 0.074, 0.38, 0.22, -0.16],
            [-0.80, -(L.wallD * 0.5 + 0.03), 0.065, 0.32, -0.24, 0.12],
            [0.80, -(L.wallD * 0.5 + 0.03), 0.070, 0.36, -0.22, -0.14]
        ];
        for (let i = 0; i < baseSpikes.length; i++) {
            const [bx, bz, rCluster, hCluster, rx, rz] = baseSpikes[i];
            const clGeo = makeCrystalSpireGeo(rCluster, hCluster);
            const cl = makeMesh(`ice_base_cluster_${i + 1}`, clGeo, matCrystal);
            cl.position.set(bx, L.dadoH - 0.04, bz);
            cl.rotation.set(rx, i * 1.1, rz);
            animGroup.add(cl);
            clGeo.dispose();
        }
    }

    if (hasRuneBrazier) {
        const sconceY = L.dadoH + L.shaftH * 0.62;
        const sconceZ = L.wallD * 0.5 + 0.065;
        const rCrystal = 0.056;
        const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(rCrystal, 0)));
        const cageGeo = new THREE.TorusGeometry(0.068, 0.011, 6, 12);
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const backplate = makeMesh(`frost_sconce_plate_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.11, 0.22, 0.04, 0.010, 1, 2.5)), matIron);
            backplate.position.set(sgn * L.pilasterX, sconceY, sconceZ);
            const arm = makeStrutBetween(`frost_sconce_arm_${tag}`, [sgn * L.pilasterX, sconceY - 0.05, sconceZ], [sgn * L.pilasterX, sconceY + 0.01, sconceZ + 0.11], 0.016, matIron, { embed: 0.015, radialSeg: 8, parent: animGroup });
            const cage = makeMesh(`frost_sconce_ring_${tag}`, cageGeo, matIron);
            cage.position.set(sgn * L.pilasterX, sconceY + 0.04, sconceZ + 0.11);
            cage.rotation.x = Math.PI * 0.5;
            const gem = markNamedPart(makeMesh(`frost_sconce_gem_${tag}`, gemGeo, matRune, false));
            gem.position.set(sgn * L.pilasterX, sconceY + 0.09, sconceZ + 0.11);
            gem.scale.set(0.85, 1.45, 0.85);
            animGroup.add(backplate, cage, gem);
            markNamedPart(arm);
        }
        gemGeo.dispose();
        cageGeo.dispose();

        const icicleXs = [-0.82, -0.44, 0.0, 0.44, 0.82];
        for (let i = 0; i < icicleXs.length; i++) {
            const rIcicle = 0.026 + (i % 2) * 0.008;
            const hIcicle = 0.18 + ((i + 1) % 3) * 0.06;
            const icGeo = makeCrystalSpireGeo(rIcicle, hIcicle);
            const ic = makeMesh(`cornice_icicle_${i + 1}`, icGeo, matCrystal);
            ic.position.set(icicleXs[i], L.wallH - L.corniceH + 0.02, L.wallD * 0.5 + 0.030);
            ic.rotation.x = Math.PI;
            animGroup.add(ic);
            icGeo.dispose();
        }
    }

    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('wall_mount', animGroup, [0, L.alcoveY, L.wallD * 0.5 + 0.085], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addAutoCollider(animGroup, { name: 'col_ice_wall_main', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}