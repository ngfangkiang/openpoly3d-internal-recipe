// Asset: modular_dungeon_pressure_tile | Pack: dungeon_module | OpenPoly3D V1.0 Recipe
// 2.000m Grid-Locked Dungeon Floor Pressure Plate Tile (top-center y=0, prismatic_slide rig)
// Arcane Dungeon Trap | Zero-Seam Flat-Edge Mating | Recessed Pit & Chiseled Flagstones

export const meta = {
    id: 'modular_dungeon_pressure_tile',
    name: 'Modular Dungeon Pressure Tile',
    pack: 'dungeon_module',
    archetype: 'modular_2m_kit',
    rigClass: 'hinge_mechanism',
    pivot: 'top-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'pressure_trigger', 'tiling_floor'],
    sceneTags: ['dungeon', 'floor', 'tile', 'modular', 'pressure_plate', 'trap', 'fantasy'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 42, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'crypt_slate', options: ['crypt_slate', 'sandstone_keep', 'obsidian_vault'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        plateRatio: { type: 'number', group: 'proportion', default: 0.56, min: 0.46, max: 0.66, step: 0.05 },
        slabDepth: { type: 'number', group: 'proportion', default: 0.26, min: 0.20, max: 0.34, step: 0.02 },
        hasCornerBollards: { type: 'boolean', group: 'structure', default: true },
        pressAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.25 },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Crypt Pressure Tile',
            values: { colorway: 'crypt_slate', accentColor: '', plateRatio: 0.56, slabDepth: 0.26, hasCornerBollards: true, pressAmount: 0.0, nightMode: false }
        },
        compact_min: {
            label: 'Shallow Bare Tile',
            values: { colorway: 'crypt_slate', accentColor: '', plateRatio: 0.46, slabDepth: 0.20, hasCornerBollards: false, pressAmount: 0.0, nightMode: false }
        },
        grand_max: {
            label: 'Heavy Keep Trigger',
            values: { colorway: 'sandstone_keep', accentColor: '', plateRatio: 0.66, slabDepth: 0.34, hasCornerBollards: true, pressAmount: 0.5, nightMode: false }
        },
        night_or_state: {
            label: 'Triggered Vault Glow',
            values: { colorway: 'obsidian_vault', accentColor: '#00E5FF', plateRatio: 0.56, slabDepth: 0.28, hasCornerBollards: true, pressAmount: 1.0, nightMode: true }
        },
        alt_silhouette: {
            label: 'Sunken Sandstone Slab',
            values: { colorway: 'sandstone_keep', accentColor: '#FF9E2C', plateRatio: 0.61, slabDepth: 0.24, hasCornerBollards: false, pressAmount: 0.75, nightMode: false }
        }
    },
    relatedAssets: ['golden_dungeon_arch_wall', 'modular_dungeon_spike_grate', 'modular_dungeon_pillar_corner', 'modular_dungeon_brazier_tile'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeFaceted,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart,
        addSocket, addCollider, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['crypt_slate', 'sandstone_keep', 'obsidian_vault'], 'crypt_slate');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const plateRatio = clamp(options.plateRatio, 0.46, 0.66, 0.56);
    const slabDepth = clamp(options.slabDepth, 0.20, 0.34, 0.26);
    const hasCornerBollards = options.hasCornerBollards !== undefined ? Boolean(options.hasCornerBollards) : true;
    const pressAmount = clamp(options.pressAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, plateRatio, slabDepth, hasCornerBollards, pressAmount, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: 'modular_2m_kit',
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        crypt_slate: {
            stone: '#6B7482',
            trim: '#4D5563',
            pitDark: '#2E333C',
            iron: '#3A414A',
            brass: '#D4A24C',
            rune: '#FF9E2C'
        },
        sandstone_keep: {
            stone: '#C6AA80',
            trim: '#947B58',
            pitDark: '#524331',
            iron: '#3E424A',
            brass: '#D9A74A',
            rune: '#FF8A2B'
        },
        obsidian_vault: {
            stone: '#484E5C',
            trim: '#313642',
            pitDark: '#1E222B',
            iron: '#2B303A',
            brass: '#C99A4E',
            rune: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.crypt_slate;
    const runeHex = resolveHex(accentColor, pal.rune);
    const smooth = clamp(roleProfile.smoothness, 2.2, 2.65, 2.45);
    const plateW = 2.0 * plateRatio;
    const pitGap = 0.044;
    const pitW = plateW + pitGap * 2.0;
    const rimW = (2.0 - pitW) * 0.5;
    const pitDepth = Math.min(0.115, slabDepth * 0.52);

    const L = strictLayout({
        tileW: 2.0,
        tileD: 2.0,
        slabDepth,
        pitDepth,
        subSlabH: slabDepth - pitDepth,
        plateW,
        pitW,
        rimW,
        pitGap,
        plateH: 0.072,
        plateRestTopY: 0.044,
        plateTravel: 0.036,
        medallionR: Math.min(0.24, plateW * 0.22),
        bollardInset: 0.84,
        smooth
    });

    const aoRange = [-L.slabDepth, 0.08];
    const activeGlowDay = pressAmount >= 0.5 ? 0.55 : 0.22;
    const activeGlowNight = pressAmount >= 0.5 ? 1.85 : 1.35;

    const matStone = makeMat('mat_tile_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02, aoYRange: aoRange, weathering: 'subtle'
    });
    const matTrim = makeMat('mat_tile_trim', 'stone_mineral', {
        color: pal.trim, roughness: 0.84, metalness: 0.04, aoYRange: aoRange, weathering: 'subtle'
    });
    const matPitDark = makeMat('mat_tile_pit_dark', 'stone_mineral', {
        color: pal.pitDark, roughness: 0.90, metalness: 0.02, aoYRange: aoRange
    });
    const matIron = makeMat('mat_tile_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.86
    });
    const matBrass = makeMat('mat_tile_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.25, metalness: 0.58, hdrMetalness: 0.90
    });
    const matRune = makeMat('mat_tile_rune', 'emissive_core', {
        color: runeHex, roughness: 0.14, metalness: 0.08,
        emissive: runeHex, emissiveIntensity: nightMode ? activeGlowNight : activeGlowDay,
        dayEmissive: runeHex, dayEmissiveIntensity: activeGlowDay,
        nightEmissive: runeHex, nightEmissiveIntensity: activeGlowNight,
        nightUseAccent: true
    });

    const matRuneDecal = makeCanvasDecal('mat_tile_rune_decal', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rOuter = w * 0.44;
        ctx.clearRect(0, 0, w, h);

        ctx.fillStyle = '#262B34';
        ctx.beginPath();
        ctx.arc(cx, cy, rOuter, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = runeHex;
        ctx.lineWidth = w * 0.032;
        ctx.beginPath();
        ctx.arc(cx, cy, rOuter * 0.86, 0, Math.PI * 2);
        ctx.stroke();

        ctx.lineWidth = w * 0.018;
        ctx.beginPath();
        ctx.arc(cx, cy, rOuter * 0.58, 0, Math.PI * 2);
        ctx.stroke();

        ctx.save();
        ctx.translate(cx, cy);
        for (let i = 0; i < 8; i++) {
            ctx.rotate(Math.PI * 0.25);
            ctx.beginPath();
            ctx.moveTo(0, -rOuter * 0.58);
            ctx.lineTo(0, -rOuter * 0.84);
            ctx.stroke();
        }
        ctx.beginPath();
        for (let i = 0; i < 4; i++) {
            const a = i * Math.PI * 0.5;
            const px = Math.cos(a) * rOuter * 0.42;
            const py = Math.sin(a) * rOuter * 0.42;
            if (i === 0) ctx.moveTo(px, py);
            else ctx.lineTo(px, py);
        }
        ctx.closePath();
        ctx.stroke();
        ctx.restore();

        ctx.fillStyle = runeHex;
        ctx.beginPath();
        ctx.arc(cx, cy, rOuter * 0.14, 0, Math.PI * 2);
        ctx.fill();
    }, {
        size: 512,
        clipCircle: true,
        roughness: 0.22,
        metalness: 0.06,
        dayEmissive: runeHex,
        dayEmissiveIntensity: activeGlowDay * 0.9,
        nightEmissive: runeHex,
        nightEmissiveIntensity: activeGlowNight * 0.85,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.crypt_slate;
        const r = rHex(applied.accentColor, p.rune);
        const pressed = Number(applied.pressAmount || 0) >= 0.5;
        const dayI = pressed ? 0.55 : 0.22;
        const nightI = pressed ? 1.85 : 1.35;
        if (matByName.mat_tile_stone) matByName.mat_tile_stone.color.set(p.stone);
        if (matByName.mat_tile_trim) matByName.mat_tile_trim.color.set(p.trim);
        if (matByName.mat_tile_pit_dark) matByName.mat_tile_pit_dark.color.set(p.pitDark);
        if (matByName.mat_tile_iron) matByName.mat_tile_iron.color.set(p.iron);
        if (matByName.mat_tile_brass) matByName.mat_tile_brass.color.set(p.brass);
        if (matByName.mat_tile_rune) {
            matByName.mat_tile_rune.color.set(r);
            setDayEmissive(matByName.mat_tile_rune, r, dayI);
            setNightEmissive(matByName.mat_tile_rune, r, nightI);
        }
        if (matByName.mat_tile_rune_decal) {
            setDayEmissive(matByName.mat_tile_rune_decal, r, dayI * 0.9);
            setNightEmissive(matByName.mat_tile_rune_decal, r, nightI * 0.85);
        }
    });

    // 1. Primary Structure: 2.000m x 2.000m Flat-Edge Foundation & Recessed Pit Surround
    const subSlab = markNamedPart(makeMesh(
        'tile_sub_slab',
        makeRoundedBox(L.tileW, L.subSlabH, L.tileD, 0.008, { segments: 1, smoothness: L.smooth, flatAxes: ['x', 'z'] }),
        matTrim
    ));
    subSlab.position.set(0, -L.pitDepth - L.subSlabH * 0.5, 0);
    animGroup.add(subSlab);

    const rimNSGeo = makeRoundedBox(L.tileW, L.pitDepth, L.rimW, 0.008, { segments: 1, smoothness: L.smooth, flatAxes: ['x', 'z'] });
    const rimEWGeo = makeRoundedBox(L.rimW, L.pitDepth, L.pitW, 0.008, { segments: 1, smoothness: L.smooth, flatAxes: ['x', 'z'] });
    for (const sgn of [-1, 1]) {
        const tagZ = sgn < 0 ? 'n' : 's';
        const rimNS = markNamedPart(makeMesh(`tile_rim_${tagZ}`, rimNSGeo, matStone));
        rimNS.position.set(0, -L.pitDepth * 0.5, sgn * (L.tileD * 0.5 - L.rimW * 0.5));
        animGroup.add(rimNS);

        const tagX = sgn < 0 ? 'w' : 'e';
        const rimEW = markNamedPart(makeMesh(`tile_rim_${tagX}`, rimEWGeo, matStone));
        rimEW.position.set(sgn * (L.tileW * 0.5 - L.rimW * 0.5), -L.pitDepth * 0.5, 0);
        animGroup.add(rimEW);
    }
    rimNSGeo.dispose();
    rimEWGeo.dispose();

    // Recessed Pit Bed & Forged Iron Liner Frame
    const pitBed = markNamedPart(makeMesh(
        'pit_floor_plate',
        makeRoundedBox(L.pitW - 0.012, 0.024, L.pitW - 0.012, 0.006, 1, L.smooth),
        matPitDark
    ));
    pitBed.position.set(0, -L.pitDepth + 0.006, 0);
    animGroup.add(pitBed);

    const linerThick = 0.028;
    const linerH = 0.026;
    const linerNSGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pitW + linerThick * 2.0, linerH, linerThick, 0.006, 1, 2.6));
    const linerEWGeo = bakeConvexEdgeHighlight(makeRoundedBox(linerThick, linerH, L.pitW, 0.006, 1, 2.6));
    for (const sgn of [-1, 1]) {
        const lNS = makeMesh(`pit_liner_${sgn < 0 ? 'n' : 's'}`, linerNSGeo, matIron);
        lNS.position.set(0, 0.005, sgn * (L.pitW * 0.5 + linerThick * 0.5));
        animGroup.add(lNS);

        const lEW = makeMesh(`pit_liner_${sgn < 0 ? 'w' : 'e'}`, linerEWGeo, matIron);
        lEW.position.set(sgn * (L.pitW * 0.5 + linerThick * 0.5), 0.005, 0);
        animGroup.add(lEW);
    }
    linerNSGeo.dispose();
    linerEWGeo.dispose();

    // 4 Corner Mechanical Spring Collars seated inside the pit
    const springH = L.pitDepth * 0.72;
    const springGeo = makeLatheProfile([
        [0.0, 0.0],
        [0.056, 0.0],
        [0.056, springH * 0.22],
        [0.042, springH * 0.30],
        [0.052, springH * 0.46],
        [0.040, springH * 0.58],
        [0.052, springH * 0.74],
        [0.042, springH * 0.88],
        [0.048, springH],
        [0.0, springH]
    ], 12);
    const springOff = L.plateW * 0.36;
    let springIdx = 0;
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            springIdx++;
            const sp = makeMesh(`pit_spring_collar_${springIdx}`, springGeo, matBrass);
            sp.position.set(sx * springOff, -L.pitDepth + 0.012, sz * springOff);
            animGroup.add(sp);
        }
    }
    springGeo.dispose();

    // 2. Articulated Pressure Plate Mechanism (Prismatic Vertical Slide, Zeroed Rest Pose)
    const platePivot = markNamedPart(mountPivotAtLocal('plate_pivot', animGroup, [0, 0, 0], {
        role: 'pressure_plate_slide',
        kind: 'prismatic_slide',
        order: 'XYZ',
        axes: ['y'],
        slideAxis: [0, -1, 0],
        limitsMeters: { y: [-L.plateTravel, 0] },
        defaultOpenRatio: pressAmount
    }));
    const plateOff = makeOffsetGroup(platePivot, 'plate_press_offset', {
        rot: [0, 0, 0],
        pos: [0, -pressAmount * L.plateTravel, 0]
    });

    const plateCenterY = L.plateRestTopY - L.plateH * 0.5;
    const plateSlab = markNamedPart(makeMesh(
        'pressure_plate_slab',
        bakeConvexEdgeHighlight(makeRoundedBox(L.plateW, L.plateH, L.plateW, 0.016, 2, L.smooth)),
        matStone
    ));
    plateSlab.position.set(0, plateCenterY, 0);
    plateOff.add(plateSlab);

    // Central Plunger Shaft descending from plate into pit bed
    const plungerH = L.pitDepth + 0.02;
    const plungerGeo = makeLatheProfile([
        [0.0, 0.0],
        [0.11, 0.0],
        [0.11, plungerH * 0.25],
        [0.075, plungerH * 0.32],
        [0.075, plungerH],
        [0.0, plungerH]
    ], 12);
    const plunger = markNamedPart(makeMesh('plate_plunger_shaft', plungerGeo, matIron));
    plunger.position.set(0, -L.pitDepth + 0.008, 0);
    plateOff.add(plunger);
    plungerGeo.dispose();

    // Forged Iron Binding Frame & Corner Gussets on the Pressure Plate
    const bandW = 0.044;
    const bandH = 0.018;
    const bandSpan = L.plateW - 0.072;
    const bandNSGeo = bakeConvexEdgeHighlight(makeRoundedBox(bandSpan, bandH, bandW, 0.006, 1, 2.6));
    const bandEWGeo = bakeConvexEdgeHighlight(makeRoundedBox(bandW, bandH, bandSpan - bandW * 2.0, 0.006, 1, 2.6));
    const bandY = L.plateRestTopY + bandH * 0.35;
    const bandOffset = L.plateW * 0.5 - 0.058;
    for (const sgn of [-1, 1]) {
        const bNS = makeMesh(`plate_iron_band_${sgn < 0 ? 'n' : 's'}`, bandNSGeo, matIron);
        bNS.position.set(0, bandY, sgn * bandOffset);
        plateOff.add(bNS);

        const bEW = makeMesh(`plate_iron_band_${sgn < 0 ? 'w' : 'e'}`, bandEWGeo, matIron);
        bEW.position.set(sgn * bandOffset, bandY, 0);
        plateOff.add(bEW);
    }
    bandNSGeo.dispose();
    bandEWGeo.dispose();

    const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.115, 0.026, 0.115, 0.008, 1, 2.6));
    const rivetGeo = makeFaceted(new THREE.OctahedronGeometry(0.016, 0));
    let brkIdx = 0;
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            brkIdx++;
            const bx = sx * (L.plateW * 0.5 - 0.068);
            const bz = sz * (L.plateW * 0.5 - 0.068);
            const brk = makeMesh(`plate_corner_bracket_${brkIdx}`, bracketGeo, matBrass);
            brk.position.set(bx, L.plateRestTopY + 0.008, bz);
            plateOff.add(brk);

            const riv = makeMesh(`plate_corner_rivet_${brkIdx}`, rivetGeo, matIron);
            riv.position.set(bx, L.plateRestTopY + 0.022, bz);
            plateOff.add(riv);
        }
    }
    bracketGeo.dispose();

    // Central Octagonal Rune Medallion + Circular Glowing Sigil Decal
    const octPts = [];
    for (let i = 0; i < 8; i++) {
        const ang = (i + 0.5) * Math.PI * 0.25;
        octPts.push([Math.cos(ang) * L.medallionR, Math.sin(ang) * L.medallionR]);
    }
    const medallionGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(octPts, 0.024, 0.006, { axis: 'y', cornerRadius: 0.012 }));
    const medallion = markNamedPart(makeMesh('plate_rune_medallion', medallionGeo, matTrim));
    medallion.position.set(0, L.plateRestTopY + 0.010, 0);
    plateOff.add(medallion);
    medallionGeo.dispose();

    const decalDiam = L.medallionR * 1.62;
    const runeDecal = mountSurfaceDecal('plate_rune_decal', medallion, matRuneDecal, [decalDiam, decalDiam], {
        face: '+y',
        shape: 'circle',
        surfaceOffset: 0.0045,
        parent: plateOff
    });
    if (runeDecal) markNamedPart(runeDecal);

    // 4 Radial Emissive Rune Strips on the Pressure Plate
    const stripLen = Math.max(0.10, L.plateW * 0.5 - L.medallionR - 0.095);
    const stripNSGeo = makeRoundedBox(0.026, 0.012, stripLen, 0.004, 1, 2.4);
    const stripEWGeo = makeRoundedBox(stripLen, 0.012, 0.026, 0.004, 1, 2.4);
    const stripDist = L.medallionR + stripLen * 0.5 + 0.016;
    for (const sgn of [-1, 1]) {
        const sNS = makeMesh(`plate_glow_strip_${sgn < 0 ? 'n' : 's'}`, stripNSGeo, matRune, false);
        sNS.position.set(0, L.plateRestTopY + 0.002, sgn * stripDist);
        plateOff.add(sNS);

        const sEW = makeMesh(`plate_glow_strip_${sgn < 0 ? 'w' : 'e'}`, stripEWGeo, matRune, false);
        sEW.position.set(sgn * stripDist, L.plateRestTopY + 0.002, 0);
        plateOff.add(sEW);
    }
    stripNSGeo.dispose();
    stripEWGeo.dispose();

    // 3. Tertiary Surface Storytelling: Perimeter Chiseled Flagstones & Conduit Bars
    const flagSpots = [
        [-0.52, -(L.tileD * 0.5 - L.rimW * 0.5), 0.34, Math.max(0.14, L.rimW * 0.62)],
        [0.50, -(L.tileD * 0.5 - L.rimW * 0.5), 0.36, Math.max(0.14, L.rimW * 0.62)],
        [-0.48, +(L.tileD * 0.5 - L.rimW * 0.5), 0.36, Math.max(0.14, L.rimW * 0.62)],
        [0.52, +(L.tileD * 0.5 - L.rimW * 0.5), 0.34, Math.max(0.14, L.rimW * 0.62)],
        [-(L.tileW * 0.5 - L.rimW * 0.5), -0.48, Math.max(0.14, L.rimW * 0.62), 0.34],
        [-(L.tileW * 0.5 - L.rimW * 0.5), 0.50, Math.max(0.14, L.rimW * 0.62), 0.36],
        [+(L.tileW * 0.5 - L.rimW * 0.5), -0.50, Math.max(0.14, L.rimW * 0.62), 0.36],
        [+(L.tileW * 0.5 - L.rimW * 0.5), 0.48, Math.max(0.14, L.rimW * 0.62), 0.34]
    ];
    for (let i = 0; i < flagSpots.length; i++) {
        const [fx, fz, fw, fd] = flagSpots[i];
        const safeW = Math.min(fw, (0.96 - Math.abs(fx)) * 2.0);
        const safeD = Math.min(fd, (0.96 - Math.abs(fz)) * 2.0);
        if (safeW < 0.08 || safeD < 0.08) continue;
        const relief = 0.012 + rand() * 0.008;
        const flag = makeMesh(`tile_flagstone_${i + 1}`, makeRoundedBox(safeW, relief, safeD, 0.008, 1, 2.4), matTrim);
        flag.position.set(fx, relief * 0.35, fz);
        flag.rotation.set((rand() - 0.5) * 0.025, (rand() - 0.5) * 0.03, (rand() - 0.5) * 0.025);
        animGroup.add(flag);
    }

    const conduitLen = Math.max(0.12, L.rimW - 0.08);
    const conduitNSGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.084, 0.018, conduitLen, 0.006, 1, 2.6));
    const conduitEWGeo = bakeConvexEdgeHighlight(makeRoundedBox(conduitLen, 0.018, 0.084, 0.006, 1, 2.6));
    const conduitCenter = L.pitW * 0.5 + linerThick + conduitLen * 0.5 + 0.008;
    for (const sgn of [-1, 1]) {
        const clampedPos = Math.min(conduitCenter, 0.96 - conduitLen * 0.5);
        const cNS = makeMesh(`conduit_channel_${sgn < 0 ? 'n' : 's'}`, conduitNSGeo, matIron);
        cNS.position.set(0, 0.004, sgn * clampedPos);
        animGroup.add(cNS);

        const cEW = makeMesh(`conduit_channel_${sgn < 0 ? 'w' : 'e'}`, conduitEWGeo, matIron);
        cEW.position.set(sgn * clampedPos, 0.004, 0);
        animGroup.add(cEW);
    }
    conduitNSGeo.dispose();
    conduitEWGeo.dispose();

    // 4. Optional Structural Accent: 4 Corner Guard Clamps & Rune Lenses (strictly inboard of 2.000m)
    if (hasCornerBollards) {
        const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.17, 0.056, 0.17, 0.014, 2, 2.5));
        const studGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11, 0.026, 0.11, 0.008, 1, 2.6));
        const lensGeo = makeFaceted(new THREE.OctahedronGeometry(0.028, 0));
        let idx = 0;
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                idx++;
                const cx = sx * L.bollardInset;
                const cz = sz * L.bollardInset;
                const guard = markNamedPart(makeMesh(`corner_clamp_${idx}`, clampGeo, matTrim));
                guard.position.set(cx, 0.020, cz);
                animGroup.add(guard);

                const stud = makeMesh(`corner_stud_${idx}`, studGeo, matIron);
                stud.position.set(cx, 0.052, cz);
                animGroup.add(stud);

                const lens = makeMesh(`corner_lens_${idx}`, lensGeo, matRune, false);
                lens.position.set(cx, 0.068, cz);
                animGroup.add(lens);
            }
        }
        clampGeo.dispose();
        studGeo.dispose();
        lensGeo.dispose();
    }
    rivetGeo.dispose();

    // 5. Modular 2m Snap Sockets & Dynamic Top-Stack Socket
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall', 'modular_floor'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall', 'modular_floor'] });
    addSocket('top_stack', plateOff, [0, L.plateRestTopY + 0.024, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup', 'vfx_status'] });

    // 6. Low-Poly Analytical Colliders (Outer Floor Base + Moving Pressure Plate)
    addCollider({
        name: 'col_tile_base',
        type: 'box',
        parentNode: animGroup,
        center: [0, -L.slabDepth * 0.5, 0],
        halfExtents: [1.0, L.slabDepth * 0.5, 1.0],
        layer: 'architecture'
    });
    addAutoCollider(plateSlab, {
        name: 'col_pressure_plate',
        type: 'box',
        parentNode: plateOff,
        layer: 'mechanism'
    });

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