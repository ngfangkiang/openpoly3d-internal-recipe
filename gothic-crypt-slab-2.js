// Asset: gothic_crypt_slab | Pack: dungeon_module | OpenPoly3D V1.0 Recipe
// Modular 2.0m x 2.0m Gothic Crypt Floor Slab (top-center y=0, locked grid, 3 structural centerpieces)
export const meta = {
    id: 'gothic_crypt_slab',
    name: 'Gothic Crypt Slab',
    pack: 'dungeon_module',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'top-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'walkable_floor', 'tiling_crypt_slab'],
    sceneTags: ['dungeon', 'gothic', 'crypt', 'floor', 'slab', 'modular', 'stone', 'fantasy'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 42, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'crypt_obsidian', options: ['crypt_obsidian', 'cathedral_limestone', 'mossy_catacomb'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        slabThickness: { type: 'number', group: 'proportion', default: 0.28, min: 0.22, max: 0.38, step: 0.04 },
        centerStyle: { type: 'select', group: 'structure', default: 'tomb_ledger', options: ['tomb_ledger', 'iron_grate', 'rune_seal'] },
        hasCornerBraziers: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Crypt Tomb Ledger', values: { colorway: 'crypt_obsidian', accentColor: '', slabThickness: 0.28, centerStyle: 'tomb_ledger', hasCornerBraziers: true, nightMode: false } },
        compact_min: { label: 'Bare Crypt Slab', values: { colorway: 'crypt_obsidian', accentColor: '', slabThickness: 0.22, centerStyle: 'tomb_ledger', hasCornerBraziers: false, nightMode: false } },
        grand_max: { label: 'Limestone Vault Grate', values: { colorway: 'cathedral_limestone', accentColor: '', slabThickness: 0.38, centerStyle: 'iron_grate', hasCornerBraziers: true, nightMode: false } },
        night_or_state: { label: 'Arcane Crypt Night', values: { colorway: 'crypt_obsidian', accentColor: '#00E5FF', slabThickness: 0.30, centerStyle: 'rune_seal', hasCornerBraziers: true, nightMode: true } },
        alt_silhouette: { label: 'Mossy Ossuary Grate', values: { colorway: 'mossy_catacomb', accentColor: '#3FB950', slabThickness: 0.34, centerStyle: 'iron_grate', hasCornerBraziers: false, nightMode: false } }
    },
    relatedAssets: ['gothic_crypt_arch_wall', 'gothic_iron_portcullis', 'gothic_stone_sarcophagus', 'crypt_wall_brazier'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeStrutBetween,
        makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeFaceted,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['crypt_obsidian', 'cathedral_limestone', 'mossy_catacomb'], 'crypt_obsidian');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const slabThickness = clamp(options.slabThickness, 0.22, 0.38, 0.28);
    const centerStyle = pick(options.centerStyle, ['tomb_ledger', 'iron_grate', 'rune_seal'], 'tomb_ledger');
    const hasCornerBraziers = options.hasCornerBraziers !== undefined ? Boolean(options.hasCornerBraziers) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, slabThickness, centerStyle, hasCornerBraziers, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        crypt_obsidian: { stone: '#58606E', trim: '#3D4450', mortar: '#252A33', iron: '#2C313A', brass: '#C49648', glow: '#FF9E2C' },
        cathedral_limestone: { stone: '#A69D8E', trim: '#7D7568', mortar: '#4A453E', iron: '#353942', brass: '#D4A24C', glow: '#FF9E2C' },
        mossy_catacomb: { stone: '#58665D', trim: '#3D4942', mortar: '#252E29', iron: '#2D3439', brass: '#A98B4A', glow: '#3FB950' }
    };
    const pal = PALETTES[colorway] || PALETTES.crypt_obsidian;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        tileSize: 2.0,
        slabH: slabThickness,
        subTopY: -0.018,
        flagH: 0.026,
        frameSpan: 1.18,
        frameW: 0.11,
        frameH: 0.036,
        bayInner: 0.96,
        brazierCoord: 0.80,
        brazierH: 0.34,
        centerTopY: centerStyle === 'tomb_ledger' ? 0.056 : (centerStyle === 'rune_seal' ? 0.024 : 0.004)
    });

    const smooth = clamp(roleProfile.smoothness, 2.2, 2.65, 2.45);
    const aoRange = [-L.slabH, hasCornerBraziers ? L.brazierH + 0.08 : 0.12];

    const matStone = makeMat('mat_crypt_stone', 'stone_mineral', {
        color: pal.stone,
        roughness: 0.89,
        metalness: 0.02,
        microKind: 'stone',
        weathering: roleProfile.weatheringPreset || 'subtle',
        aoYRange: aoRange
    });
    const matTrim = makeMat('mat_crypt_trim', 'stone_mineral', {
        color: pal.trim,
        roughness: 0.84,
        metalness: 0.04,
        microKind: 'stone',
        weathering: roleProfile.weatheringPreset || 'subtle',
        aoYRange: aoRange
    });
    const matMortar = makeMat('mat_crypt_mortar', 'stone_mineral', {
        color: pal.mortar,
        roughness: 0.92,
        metalness: 0.02,
        microKind: 'stone',
        aoYRange: [-L.slabH, 0.02]
    });
    const matIron = makeMat('mat_crypt_iron', 'metal_hardware', {
        color: pal.iron,
        roughness: 0.32,
        metalness: 0.56,
        hdrMetalness: 0.88,
        microKind: 'metal'
    });
    const matBrass = makeMat('mat_crypt_brass', 'metal_hardware', {
        color: pal.brass,
        roughness: 0.25,
        metalness: 0.58,
        hdrMetalness: 0.90
    });
    const matGlow = makeMat('mat_crypt_glow', 'emissive_core', {
        color: glowHex,
        roughness: 0.14,
        metalness: 0.06,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.crypt_obsidian;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_crypt_stone) matByName.mat_crypt_stone.color.set(p.stone);
        if (matByName.mat_crypt_trim) matByName.mat_crypt_trim.color.set(p.trim);
        if (matByName.mat_crypt_mortar) matByName.mat_crypt_mortar.color.set(p.mortar);
        if (matByName.mat_crypt_iron) matByName.mat_crypt_iron.color.set(p.iron);
        if (matByName.mat_crypt_brass) matByName.mat_crypt_brass.color.set(p.brass);
        if (matByName.mat_crypt_glow) {
            matByName.mat_crypt_glow.color.set(g);
            setDayEmissive(matByName.mat_crypt_glow, g, 0.28);
            setNightEmissive(matByName.mat_crypt_glow, g, 1.55);
        }
        if (matByName.decal_crypt_seal) {
            setDayEmissive(matByName.decal_crypt_seal, g, 0.25);
            setNightEmissive(matByName.decal_crypt_seal, g, 1.45);
        }
    });

    // 1. Primary 2.000m x 2.000m seamless mating sub-slab (flatAxes x & z prevent V-groove seams)
    const subH = L.slabH + L.subTopY;
    const subSlabGeo = makeRoundedBox(L.tileSize, subH, L.tileSize, 0.004, {
        segments: 1,
        smoothness: smooth,
        flatAxes: ['x', 'z']
    });
    const subSlab = markNamedPart(makeMesh('crypt_sub_slab', subSlabGeo, matMortar));
    subSlab.position.set(0, L.subTopY - subH * 0.5, 0);
    animGroup.add(subSlab);

    // Sculpted side dado bands inset safely within |x|,|z| <= 0.996m
    const sideBandH = Math.min(0.085, subH * 0.34);
    const sideBandY = -L.slabH + sideBandH * 0.5 + 0.025;
    const sideBandGeoX = makeRoundedBox(1.88, sideBandH, 0.016, 0.004, 1, smooth);
    const sideBandGeoZ = makeRoundedBox(0.016, sideBandH, 1.88, 0.004, 1, smooth);
    for (const sgn of [-1, 1]) {
        const bandZ = makeMesh(`slab_dado_${sgn > 0 ? 'n' : 's'}`, sideBandGeoX, matTrim);
        bandZ.position.set(0, sideBandY, sgn * 0.986);
        const bandX = makeMesh(`slab_dado_${sgn > 0 ? 'e' : 'w'}`, sideBandGeoZ, matTrim);
        bandX.position.set(sgn * 0.986, sideBandY, 0);
        animGroup.add(bandZ, bandX);
    }
    sideBandGeoX.dispose();
    sideBandGeoZ.dispose();

    // 2. Perimeter chiseled flagstones (12 non-overlapping slabs inset inside 0.985m)
    const cornerFlagGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.36, L.flagH, 0.36, 0.012, 2, smooth));
    const cornerCoords = [[-0.79, -0.79], [0.79, -0.79], [-0.79, 0.79], [0.79, 0.79]];
    for (let i = 0; i < cornerCoords.length; i++) {
        const [cx, cz] = cornerCoords[i];
        const flag = makeMesh(`flagstone_corner_${i + 1}`, cornerFlagGeo, matStone);
        const jitterY = (rand() - 0.5) * 0.004;
        flag.position.set(cx, L.subTopY + L.flagH * 0.5 - 0.006 + jitterY, cz);
        flag.rotation.set((rand() - 0.5) * 0.016, 0, (rand() - 0.5) * 0.016);
        animGroup.add(flag);
    }
    cornerFlagGeo.dispose();

    const edgeFlagGeoX = bakeConvexEdgeHighlight(makeRoundedBox(0.56, L.flagH, 0.34, 0.012, 2, smooth));
    const edgeFlagGeoZ = bakeConvexEdgeHighlight(makeRoundedBox(0.34, L.flagH, 0.56, 0.012, 2, smooth));
    let edgeIdx = 1;
    for (const sgn of [-1, 1]) {
        for (const off of [-0.30, 0.30]) {
            const flagNS = makeMesh(`flagstone_edge_${edgeIdx++}`, edgeFlagGeoX, (edgeIdx % 2 === 0) ? matStone : matTrim);
            flagNS.position.set(off, L.subTopY + L.flagH * 0.5 - 0.006 + (rand() - 0.5) * 0.005, sgn * 0.80);
            flagNS.rotation.set((rand() - 0.5) * 0.018, 0, (rand() - 0.5) * 0.014);
            animGroup.add(flagNS);

            const flagEW = makeMesh(`flagstone_edge_${edgeIdx++}`, edgeFlagGeoZ, (edgeIdx % 2 === 0) ? matStone : matTrim);
            flagEW.position.set(sgn * 0.80, L.subTopY + L.flagH * 0.5 - 0.006 + (rand() - 0.5) * 0.005, off);
            flagEW.rotation.set((rand() - 0.5) * 0.014, 0, (rand() - 0.5) * 0.018);
            animGroup.add(flagEW);
        }
    }
    edgeFlagGeoX.dispose();
    edgeFlagGeoZ.dispose();

    // 3. Inner gothic curb frame (non-overlapping N/S + E/W rails) & 4 iron/brass corner bosses
    const railHalf = L.frameSpan * 0.5 - L.frameW * 0.5;
    const railNSGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.frameSpan, L.frameH, L.frameW, 0.012, 2, smooth));
    const railEWGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.frameW, L.frameH, L.frameSpan - L.frameW * 2.0 - 0.004, 0.012, 2, smooth));
    for (const sgn of [-1, 1]) {
        const rNS = markNamedPart(makeMesh(`crypt_frame_${sgn > 0 ? 'n' : 's'}`, railNSGeo, matTrim));
        rNS.position.set(0, L.subTopY + L.frameH * 0.5 - 0.004, sgn * railHalf);
        const rEW = markNamedPart(makeMesh(`crypt_frame_${sgn > 0 ? 'e' : 'w'}`, railEWGeo, matTrim));
        rEW.position.set(sgn * railHalf, L.subTopY + L.frameH * 0.5 - 0.004, 0);
        animGroup.add(rNS, rEW);
    }
    railNSGeo.dispose();
    railEWGeo.dispose();

    const bossPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.145, 0.016, 0.145, 0.010, 1, 2.6));
    const bossStudGeo = makeLatheProfile([[0, 0], [0.028, 0], [0.026, 0.014], [0.014, 0.024], [0, 0.026]], 10);
    const bossCoords = [[-railHalf, -railHalf], [railHalf, -railHalf], [-railHalf, railHalf], [railHalf, railHalf]];
    for (let i = 0; i < bossCoords.length; i++) {
        const [bx, bz] = bossCoords[i];
        const plate = makeMesh(`frame_corner_boss_${i + 1}`, bossPlateGeo, matIron);
        plate.position.set(bx, L.subTopY + L.frameH - 0.001, bz);
        plate.rotation.y = Math.PI * 0.25;
        const stud = makeMesh(`frame_corner_stud_${i + 1}`, bossStudGeo, matBrass);
        stud.position.set(bx, L.subTopY + L.frameH + 0.004, bz);
        animGroup.add(plate, stud);
    }
    bossPlateGeo.dispose();
    bossStudGeo.dispose();

    // 4. Centerpiece structural variations (tomb_ledger | iron_grate | rune_seal)
    if (centerStyle === 'tomb_ledger') {
        const baseLedgerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.84, 0.044, 0.90, 0.016, 2, smooth));
        const baseLedger = markNamedPart(makeMesh('crypt_ledger_base', baseLedgerGeo, matTrim));
        baseLedger.position.set(0, L.subTopY + 0.016, 0);
        animGroup.add(baseLedger);

        const topLedgerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.72, 0.036, 0.80, 0.014, 2, smooth));
        const topLedger = markNamedPart(makeMesh('crypt_ledger_top', topLedgerGeo, matStone));
        topLedger.position.set(0, L.subTopY + 0.050, 0);
        animGroup.add(topLedger);

        // Gothic pointed-arch relief molding atop the ledger
        const archPts = [
            [-0.24, -0.32], [0.24, -0.32], [0.24, 0.10],
            [0.18, 0.22], [0.08, 0.30], [0.0, 0.34],
            [-0.08, 0.30], [-0.18, 0.22], [-0.24, 0.10]
        ];
        const archReliefGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(archPts, 0.018, 0.006, { axis: 'y', cornerRadius: 0.012, bevelSegments: 2 }));
        const archRelief = markNamedPart(makeMesh('crypt_gothic_arch_relief', archReliefGeo, matTrim));
        archRelief.position.set(0, L.subTopY + 0.072, 0);
        animGroup.add(archRelief);

        // Gothic heraldic cross & epitaph decal on the arch relief
        const decalLedger = makeCanvasDecal('decal_crypt_ledger', (ctx, w, h) => {
            ctx.clearRect(0, 0, w, h);
            ctx.strokeStyle = '#C49648';
            ctx.lineWidth = 10;
            ctx.beginPath();
            ctx.moveTo(w * 0.5, h * 0.14);
            ctx.lineTo(w * 0.5, h * 0.84);
            ctx.moveTo(w * 0.26, h * 0.38);
            ctx.lineTo(w * 0.74, h * 0.38);
            ctx.stroke();
            ctx.strokeStyle = '#E6C37A';
            ctx.lineWidth = 5;
            ctx.beginPath();
            ctx.arc(w * 0.5, h * 0.38, w * 0.12, 0, Math.PI * 2);
            ctx.stroke();
            for (const ry of [0.62, 0.72]) {
                ctx.beginPath();
                ctx.moveTo(w * 0.32, h * ry);
                ctx.lineTo(w * 0.68, h * ry);
                ctx.stroke();
            }
        }, { width: 512, height: 512, roughness: 0.48, metalness: 0.35, transparent: true });
        mountSurfaceDecal('crypt_ledger_emblem', archRelief, decalLedger, [0.38, 0.52], {
            face: '+y', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: animGroup
        });

        // 4 corner wrought-iron lifting rings & anchor brackets
        const bracketGeo = makeRoundedBox(0.085, 0.022, 0.085, 0.008, 1, 2.6);
        const rRing = 0.044;
        const ringGeo = new THREE.TorusGeometry(rRing, 0.010, 6, 14);
        const ringPts = [[-0.27, -0.30], [0.27, -0.30], [-0.27, 0.30], [0.27, 0.30]];
        for (let i = 0; i < ringPts.length; i++) {
            const [rx, rz] = ringPts[i];
            const brk = makeMesh(`ledger_ring_bracket_${i + 1}`, bracketGeo, matIron);
            brk.position.set(rx, L.subTopY + 0.070, rz);
            const ring = makeMesh(`ledger_iron_ring_${i + 1}`, ringGeo, matIron);
            ring.position.set(rx, L.subTopY + 0.083, rz);
            ring.rotation.x = Math.PI * 0.5;
            animGroup.add(brk, ring);
        }
        bracketGeo.dispose();
        ringGeo.dispose();
    } else if (centerStyle === 'iron_grate') {
        const vaultFloor = markNamedPart(makeMesh('crypt_vault_floor', makeRoundedBox(0.92, 0.020, 0.92, 0.006, 1, 2.5), matMortar));
        vaultFloor.position.set(0, L.subTopY - 0.004, 0);
        animGroup.add(vaultFloor);

        const barLongGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028, 0.022, 0.94, 0.006, 1, 2.6));
        const barCrossGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.94, 0.020, 0.026, 0.006, 1, 2.6));
        const barOffsets = [-0.34, -0.17, 0.0, 0.17, 0.34];
        for (let i = 0; i < barOffsets.length; i++) {
            const bL = makeMesh(`grate_bar_long_${i + 1}`, barLongGeo, matIron);
            bL.position.set(barOffsets[i], L.subTopY + 0.015, 0);
            animGroup.add(bL);
        }
        const crossOffsets = [-0.30, -0.10, 0.10, 0.30];
        for (let i = 0; i < crossOffsets.length; i++) {
            const bC = makeMesh(`grate_bar_cross_${i + 1}`, barCrossGeo, matIron);
            bC.position.set(0, L.subTopY + 0.025, crossOffsets[i]);
            animGroup.add(bC);
        }
        barLongGeo.dispose();
        barCrossGeo.dispose();

        // Central wrought-iron gothic rose boss & hinge knuckles
        const roseBossGeo = makeLatheProfile([[0, 0], [0.13, 0], [0.125, 0.018], [0.09, 0.028], [0, 0.032]], 12);
        const roseBoss = markNamedPart(makeMesh('grate_center_rose', roseBossGeo, matIron));
        roseBoss.position.set(0, L.subTopY + 0.012, 0);
        const roseGem = makeMesh('grate_center_stud', makeFaceted(new THREE.OctahedronGeometry(0.038, 0)), matBrass);
        roseGem.position.set(0, L.subTopY + 0.044, 0);
        animGroup.add(roseBoss, roseGem);

        const hingeGeo = makeRoundedBox(0.11, 0.028, 0.064, 0.008, 1, 2.6);
        for (const [hi, hx] of [[1, -0.28], [2, 0.28]]) {
            const hinge = makeMesh(`grate_hinge_${hi}`, hingeGeo, matIron);
            hinge.position.set(hx, L.subTopY + 0.028, -0.45);
            animGroup.add(hinge);
        }
        hingeGeo.dispose();

        const pullRing = makeMesh('grate_pull_ring', new THREE.TorusGeometry(0.052, 0.011, 6, 14), matBrass);
        pullRing.position.set(0, L.subTopY + 0.038, 0.36);
        pullRing.rotation.x = Math.PI * 0.5;
        animGroup.add(pullRing);
    } else {
        // rune_seal: stepped gothic stone medallion + circular glowing occult seal + 4 iron clamps
        const rSeal = 0.45;
        const sealBasinGeo = makeLatheProfile([
            [0, 0], [rSeal, 0], [rSeal, 0.028], [rSeal - 0.055, 0.036],
            [rSeal - 0.075, 0.024], [0, 0.024]
        ], 24);
        const sealBasin = markNamedPart(makeMesh('crypt_rune_basin', sealBasinGeo, matTrim));
        sealBasin.position.set(0, L.subTopY - 0.004, 0);
        animGroup.add(sealBasin);

        const sealDiskGeo = makeLatheProfile([[0, 0], [0.35, 0], [0.35, 0.016], [0, 0.016]], 24);
        const sealDisk = markNamedPart(makeMesh('crypt_rune_disk', sealDiskGeo, matStone));
        sealDisk.position.set(0, L.subTopY + 0.016, 0);
        animGroup.add(sealDisk);

        const decalSeal = makeCanvasDecal('decal_crypt_seal', (ctx, w, h) => {
            const cx = w * 0.5;
            const cy = h * 0.5;
            ctx.fillStyle = '#1E222B';
            ctx.fillRect(0, 0, w, h);
            ctx.strokeStyle = glowHex;
            ctx.lineWidth = 10;
            ctx.beginPath();
            ctx.arc(cx, cy, w * 0.43, 0, Math.PI * 2);
            ctx.stroke();
            ctx.lineWidth = 6;
            ctx.beginPath();
            ctx.arc(cx, cy, w * 0.30, 0, Math.PI * 2);
            ctx.stroke();
            for (let k = 0; k < 8; k++) {
                const a = (k * Math.PI) / 4;
                ctx.beginPath();
                ctx.moveTo(cx + Math.cos(a) * w * 0.14, cy + Math.sin(a) * w * 0.14);
                ctx.lineTo(cx + Math.cos(a) * w * 0.42, cy + Math.sin(a) * w * 0.42);
                ctx.stroke();
            }
            ctx.strokeStyle = '#D4A24C';
            ctx.lineWidth = 7;
            ctx.beginPath();
            for (let k = 0; k <= 4; k++) {
                const a = (k * Math.PI) / 2;
                const px = cx + Math.cos(a) * w * 0.24;
                const py = cy + Math.sin(a) * w * 0.24;
                if (k === 0) ctx.moveTo(px, py);
                else ctx.lineTo(px, py);
            }
            ctx.stroke();
        }, {
            width: 512, height: 512, roughness: 0.36, metalness: 0.24,
            clipCircle: true, transparent: true,
            dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
            nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
        });
        mountSurfaceDecal('crypt_rune_seal_decal', sealDisk, decalSeal, [0.64, 0.64], {
            face: '+y', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: animGroup
        });

        const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11, 0.032, 0.18, 0.010, 1, 2.6));
        const shardGeo = makeFaceted(new THREE.OctahedronGeometry(0.032, 0));
        for (let i = 0; i < 4; i++) {
            const ang = i * Math.PI * 0.5;
            const cx = Math.sin(ang) * 0.44;
            const cz = Math.cos(ang) * 0.44;
            const cl = makeMesh(`rune_clamp_${i + 1}`, clampGeo, matIron);
            cl.position.set(cx, L.subTopY + 0.026, cz);
            cl.rotation.y = ang;
            const shard = makeMesh(`rune_shard_${i + 1}`, shardGeo, matGlow, false);
            shard.position.set(cx, L.subTopY + 0.052, cz);
            shard.scale.set(0.85, 1.35, 0.85);
            animGroup.add(cl, shard);
        }
        clampGeo.dispose();
        shardGeo.dispose();
    }

    // 5. Optional 4 corner gothic wrought-iron braziers (inset strictly inside 2.0m tile bounds)
    if (hasCornerBraziers) {
        const plinthGeo = makeLatheProfile([
            [0, 0], [0.115, 0], [0.105, 0.035], [0.075, 0.062], [0, 0.062]
        ], 8);
        const bowlGeo = makeLatheProfile([
            [0, 0], [0.055, 0], [0.095, 0.032], [0.115, 0.088],
            [0.125, 0.102], [0.098, 0.102], [0.082, 0.048], [0, 0.042]
        ], 10);
        const emberGeo = makeFaceted(new THREE.OctahedronGeometry(0.054, 0));
        const bCoords = [
            [-L.brazierCoord, -L.brazierCoord],
            [L.brazierCoord, -L.brazierCoord],
            [-L.brazierCoord, L.brazierCoord],
            [L.brazierCoord, L.brazierCoord]
        ];
        for (let i = 0; i < bCoords.length; i++) {
            const [bx, bz] = bCoords[i];
            const idx = i + 1;
            const plinth = makeMesh(`brazier_plinth_${idx}`, plinthGeo, matTrim);
            plinth.position.set(bx, L.subTopY + 0.012, bz);
            animGroup.add(plinth);

            const bowlY = L.subTopY + 0.21;
            const bowl = markNamedPart(makeMesh(`brazier_bowl_${idx}`, bowlGeo, matIron));
            bowl.position.set(bx, bowlY, bz);
            animGroup.add(bowl);

            for (let leg = 0; leg < 3; leg++) {
                const a = (leg * Math.PI * 2) / 3 + i * 0.4;
                const pBot = [bx + Math.cos(a) * 0.078, L.subTopY + 0.048, bz + Math.sin(a) * 0.078];
                const pTop = [bx + Math.cos(a) * 0.066, bowlY + 0.030, bz + Math.sin(a) * 0.066];
                makeStrutBetween(`brazier_leg_${idx}_${leg + 1}`, pBot, pTop, [0.014, 0.011], matIron, {
                    embed: 0.014, radialSeg: 6, parent: animGroup
                });
            }

            const ember = makeMesh(`brazier_ember_${idx}`, emberGeo, matGlow, false);
            ember.position.set(bx, bowlY + 0.082, bz);
            ember.scale.set(1.0, 1.35 + rand() * 0.25, 1.0);
            ember.rotation.y = rand() * Math.PI;
            animGroup.add(ember);
        }
        plinthGeo.dispose();
        bowlGeo.dispose();
        emberGeo.dispose();
    }

    // 6. Asymmetric micro-detail: weathered iron shackle ring anchored on east frame rail
    const shacklePlate = makeMesh('crypt_shackle_plate', makeRoundedBox(0.064, 0.016, 0.064, 0.006, 1, 2.5), matIron);
    shacklePlate.position.set(railHalf, L.subTopY + L.frameH, 0.22);
    const shackleRing = makeMesh('crypt_shackle_ring', new THREE.TorusGeometry(0.036, 0.008, 6, 12), matBrass);
    shackleRing.position.set(railHalf + 0.018, L.subTopY + L.frameH + 0.012, 0.22);
    shackleRing.rotation.set(Math.PI * 0.45, 0.18, 0);
    animGroup.add(shacklePlate, shackleRing);

    // 7. Standard 2m modular snap sockets + tile center socket + architecture collider
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('tile_center', animGroup, [0, L.centerTopY, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addAutoCollider(subSlab, { name: 'col_crypt_slab_base', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'locked',
        rigMetrics: {}
    });
}