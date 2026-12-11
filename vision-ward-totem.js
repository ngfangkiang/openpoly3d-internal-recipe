// Asset: vision_ward_totem | Pack: world_signifier_pack | OpenPoly3D V1.0 Recipe
// Sculpted vinyl-chibi arcane vision ward totem with stepped stone plinth, guardian reliefs,
// optional carved wing-fins, counter-rotating MASK rune rings, and a levitating all-seeing eye core.

export const meta = {
    id: 'vision_ward_totem',
    name: 'Vision Ward Totem',
    pack: 'world_signifier_pack',
    archetype: 'vfx_signifier',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.92, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['world_signifier', 'vision_beacon', 'rotary_rune', 'night_beacon'],
    sceneTags: ['totem', 'ward', 'vision', 'rune', 'beacon', 'fantasy', 'moba', 'signifier'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 28, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'emerald_ward', options: ['emerald_ward', 'arcane_cyan', 'solar_sentinel', 'crimson_truesight'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.3, step: 0.1 },
        shardCount: { type: 'number', group: 'structure', default: 6, min: 4, max: 8, step: 2 },
        hasWingFins: { type: 'boolean', group: 'structure', default: true },
        hasVisionRing: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Emerald Vision Ward',
            values: { colorway: 'emerald_ward', accentColor: '', scale: 1.0, shardCount: 6, hasWingFins: true, hasVisionRing: true, nightMode: false }
        },
        compact_min: {
            label: 'Compact Obelisk Ward',
            values: { colorway: 'solar_sentinel', accentColor: '', scale: 0.8, shardCount: 4, hasWingFins: false, hasVisionRing: false, nightMode: false }
        },
        grand_max: {
            label: 'Grand Arcane Sentinel',
            values: { colorway: 'arcane_cyan', accentColor: '', scale: 1.3, shardCount: 8, hasWingFins: true, hasVisionRing: true, nightMode: false }
        },
        night_or_state: {
            label: 'Crimson Truesight Night',
            values: { colorway: 'crimson_truesight', accentColor: '#FF3B6B', scale: 1.1, shardCount: 6, hasWingFins: true, hasVisionRing: true, nightMode: true }
        },
        alt_silhouette: {
            label: 'Solar Pillar Beacon',
            values: { colorway: 'solar_sentinel', accentColor: '#FF9E2C', scale: 1.1, shardCount: 8, hasWingFins: false, hasVisionRing: true, nightMode: false }
        }
    },
    relatedAssets: ['healing_shrine_fountain', 'teleport_waypoint_obelisk', 'arcane_barrier_pylon', 'quest_beacon_marker'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, rand, strictLayout,
        makeGroup, makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
        makeFaceted, bakeConvexEdgeHighlight, wrapRibbonOnSurface,
        makeVfxAlphaGradient, makeVolumetricShellPair, makeShockwaveRingGeo,
        makeCanvasDecal, mountSurfaceDecal,
        inferPropVfxRoleProfile, registerMaterialEffect, registerStyleUpdater, markNamedPart,
        addSocket, addCollider, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['emerald_ward', 'arcane_cyan', 'solar_sentinel', 'crimson_truesight'], 'emerald_ward');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const scaleVal = clamp(options.scale, 0.8, 1.3, 1.0);
    const shardCount = clampInt(options.shardCount, 4, 8, 6);
    const hasWingFins = options.hasWingFins !== undefined ? Boolean(options.hasWingFins) : true;
    const hasVisionRing = options.hasVisionRing !== undefined ? Boolean(options.hasVisionRing) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, scale: scaleVal, shardCount, hasWingFins, hasVisionRing, nightMode });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags
    });

    const PALETTES = {
        emerald_ward: {
            wood: '#7E5434',
            woodDark: '#553720',
            stone: '#66707D',
            brass: '#D4A24C',
            iron: '#343B45',
            cloth: '#2E6F4E',
            glow: '#2CFF9E',
            ramp: ['#FFFFFF', '#A8FFCF', '#1EC97A', '#0A3B28']
        },
        arcane_cyan: {
            wood: '#5E4B6E',
            woodDark: '#3E304B',
            stone: '#5B667A',
            brass: '#C9B37E',
            iron: '#2E3645',
            cloth: '#2F5FA8',
            glow: '#00E5FF',
            ramp: ['#FFFFFF', '#99F6FF', '#0088FF', '#141B4D']
        },
        solar_sentinel: {
            wood: '#946338',
            woodDark: '#674122',
            stone: '#7B7468',
            brass: '#E2B14B',
            iron: '#3D3732',
            cloth: '#B8423B',
            glow: '#FFAA2C',
            ramp: ['#FFFFFF', '#FFF1A6', '#F29F2B', '#5C2C08']
        },
        crimson_truesight: {
            wood: '#5C3942',
            woodDark: '#3B222A',
            stone: '#504C58',
            brass: '#C9965B',
            iron: '#2A2730',
            cloth: '#8C233A',
            glow: '#FF3B6B',
            ramp: ['#FFF0F4', '#FF789B', '#D41E4A', '#3B0818']
        }
    };
    const pal = PALETTES[colorway] || PALETTES.emerald_ward;
    const glowHex = resolveHex(accentColor, pal.glow);

    const S = scaleVal;
    const L = strictLayout({
        S,
        rBacking: (hasVisionRing ? 0.86 : 0.48) * S,
        backingH: 0.016 * S,
        plinthW1: 0.56 * S,
        plinthD1: 0.56 * S,
        plinthH1: 0.16 * S,
        plinthW2: 0.44 * S,
        plinthD2: 0.44 * S,
        plinthH2: 0.11 * S,
        plinthTopY: 0.278 * S,
        shaftW: 0.27 * S,
        shaftD: 0.25 * S,
        shaftH: 0.72 * S,
        pillarMidY: 0.62 * S,
        pillarTopY: 0.98 * S,
        crownBaseY: 0.98 * S,
        eyeY: 1.28 * S,
        rEye: 0.145 * S,
        rRingInner: 0.34 * S,
        rRingOuter: 0.82 * S,
        rShardOrbit: (hasVisionRing ? 0.70 : 0.46) * S,
        shardCount,
        hasWingFins,
        hasVisionRing
    });

    const texRune = makeVfxAlphaGradient('rune_ring', { size: 128, steps: 4, colorRamp: pal.ramp });
    const texGlyph = makeVfxAlphaGradient('arcane_glyph_band', { size: 128, wrap: 'repeat', steps: 4, colorRamp: pal.ramp });

    const matBacking = makeMat('mat_ward_backing', 'stone_mineral', {
        color: '#181E27', roughness: 0.90, metalness: 0.04, microKind: 'stone'
    });
    const matStone = makeMat('mat_ward_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.04, microKind: 'stone', weathering: 'subtle'
    });
    const matWood = makeMat('mat_ward_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.72, metalness: 0.04, microKind: 'bark', weathering: 'subtle'
    });
    const matWoodDark = makeMat('mat_ward_wood_dark', 'wood_natural', {
        color: pal.woodDark, roughness: 0.76, metalness: 0.03, microKind: 'wood'
    });
    const matBrass = makeMat('mat_ward_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.86, microKind: 'metal'
    });
    const matIron = makeMat('mat_ward_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.82, microKind: 'metal'
    });
    const matCloth = makeMat('mat_ward_cloth', 'cloth_accent', {
        color: pal.cloth, roughness: 0.78, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matPupil = makeMat('mat_ward_pupil', 'secondary_trim', {
        color: '#12161F', roughness: 0.10, metalness: 0.25, surfaceFinish: 'glossy'
    });

    const matCoreSolid = makeMat('mat_ward_eye_core', 'emissive_core', {
        color: '#FFFFFF', roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.75 : 0.95,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.95,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.75, nightUseAccent: true
    });
    const matHaloBlend = makeMat('mat_ward_eye_halo', 'emissive_core', {
        color: glowHex, roughness: 0.16, metalness: 0.0, transparent: true, opacity: 0.34,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.30 : 0.60,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.60,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.30, nightUseAccent: true
    });
    const matRuneMask = makeMat('mat_ward_rune_mask', 'emissive_core', {
        color: '#FFFFFF', map: texRune, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.22, metalness: 0.0,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.82,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.82,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matGlyphMask = makeMat('mat_ward_glyph_mask', 'emissive_core', {
        color: '#FFFFFF', map: texGlyph, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.22, metalness: 0.0,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.78,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.78,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.50, nightUseAccent: true
    });

    registerMaterialEffect(matGlyphMask, {
        scrollUV: [0.34, 0],
        pulseHz: roleProfile.materialEffects.pulseHz || 1.4,
        pulseAmpRange: [0.76, 1.28]
    });
    registerMaterialEffect(matRuneMask, {
        scrollUV: [0, 0],
        pulseHz: 1.1,
        pulseAmpRange: [0.80, 1.22]
    });

    const matPlinthDecal = makeCanvasDecal('mat_ward_plinth_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx.strokeStyle = pal.brass;
        ctx.lineWidth = 8;
        ctx.beginPath();
        ctx.moveTo(cx - w * 0.34, cy);
        ctx.quadraticCurveTo(cx, cy - h * 0.34, cx + w * 0.34, cy);
        ctx.quadraticCurveTo(cx, cy + h * 0.34, cx - w * 0.34, cy);
        ctx.closePath();
        ctx.stroke();

        ctx.fillStyle = glowHex;
        ctx.beginPath();
        ctx.arc(cx, cy, h * 0.14, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = '#141922';
        ctx.beginPath();
        ctx.ellipse(cx, cy, h * 0.042, h * 0.11, 0, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = pal.brass;
        ctx.lineWidth = 5;
        for (const sgn of [-1, 1]) {
            ctx.beginPath();
            ctx.moveTo(cx + sgn * w * 0.40, cy - h * 0.18);
            ctx.lineTo(cx + sgn * w * 0.40, cy + h * 0.18);
            ctx.stroke();
        }
    }, {
        width: 256, height: 128, roughness: 0.45, metalness: 0.25,
        emissive: glowHex, emissiveIntensity: nightMode ? 0.65 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.65, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.emerald_ward;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_ward_wood) matByName.mat_ward_wood.color.set(p.wood);
        if (matByName.mat_ward_wood_dark) matByName.mat_ward_wood_dark.color.set(p.woodDark);
        if (matByName.mat_ward_stone) matByName.mat_ward_stone.color.set(p.stone);
        if (matByName.mat_ward_brass) matByName.mat_ward_brass.color.set(p.brass);
        if (matByName.mat_ward_iron) matByName.mat_ward_iron.color.set(p.iron);
        if (matByName.mat_ward_cloth) matByName.mat_ward_cloth.color.set(p.cloth);
        for (const [mName, dInt, nInt] of [
            ['mat_ward_eye_core', 0.95, 1.75],
            ['mat_ward_eye_halo', 0.60, 1.30],
            ['mat_ward_rune_mask', 0.82, 1.55],
            ['mat_ward_glyph_mask', 0.78, 1.50],
            ['mat_ward_plinth_decal', 0.22, 0.65]
        ]) {
            if (matByName[mName]) {
                setDayEmissive(matByName[mName], g, dInt);
                setNightEmissive(matByName[mName], g, nInt);
            }
        }
    });

    const totemGroup = makeGroup('totem_body_group');
    animGroup.add(totemGroup);

    // 1. Daylight-contrast dark ground backing disc
    const backingGeo = makeLatheProfile([
        [0, 0],
        [L.rBacking, 0],
        [L.rBacking * 0.98, L.backingH],
        [0, L.backingH]
    ], 28);
    const backingMesh = markNamedPart(makeMesh('ward_daylight_backing', backingGeo, matBacking));
    totemGroup.add(backingMesh);
    backingGeo.dispose();

    // 2. Stepped stone plinth & corner claw buttresses
    const plinth1Geo = makeRoundedBox(L.plinthW1, L.plinthH1, L.plinthD1, 0.026 * S, { segments: 2, smoothness: 2.25, taper: 0.92 });
    const plinth1 = markNamedPart(makeMesh('ward_plinth_lower', plinth1Geo, matStone));
    plinth1.position.set(0, L.backingH - 0.006 * S + L.plinthH1 * 0.5, 0);
    totemGroup.add(plinth1);
    plinth1Geo.dispose();

    const plinth2Geo = makeRoundedBox(L.plinthW2, L.plinthH2, L.plinthD2, 0.022 * S, { segments: 2, smoothness: 2.25, taper: 0.88 });
    const plinth2 = markNamedPart(makeMesh('ward_plinth_upper', plinth2Geo, matStone));
    plinth2.position.set(0, L.plinthTopY - L.plinthH2 * 0.5, 0);
    totemGroup.add(plinth2);
    plinth2Geo.dispose();

    mountSurfaceDecal('ward_plinth_sigil_front', plinth1, matPlinthDecal, [L.plinthW1 * 0.56, L.plinthH1 * 0.62], {
        face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: totemGroup
    });
    mountSurfaceDecal('ward_plinth_sigil_back', plinth1, matPlinthDecal, [L.plinthW1 * 0.56, L.plinthH1 * 0.62], {
        face: '-z', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: totemGroup
    });

    const buttressPts = [
        [-0.04 * S, 0],
        [0.095 * S, 0],
        [0.072 * S, 0.08 * S],
        [0.024 * S, 0.21 * S],
        [-0.04 * S, 0.22 * S]
    ];
    const buttressGeo = makeBeveledExtrude(buttressPts, 0.068 * S, 0.010 * S, { cornerRadius: 0.012 * S, bevelSegments: 2 });
    for (let i = 0; i < 4; i++) {
        const ang = (i * Math.PI) * 0.5 + Math.PI * 0.25;
        const bMesh = makeMesh(`ward_plinth_buttress_${i + 1}`, buttressGeo, matIron);
        bMesh.position.set(Math.cos(ang) * L.plinthW1 * 0.44, L.backingH - 0.004 * S, Math.sin(ang) * L.plinthD1 * 0.44);
        bMesh.rotation.y = -ang;
        totemGroup.add(bMesh);
    }
    buttressGeo.dispose();

    // Asymmetric plinth moss/crystal accent on +X front-left corner
    const cornerShardGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.052 * S, 0)));
    const cornerShardA = makeMesh('ward_plinth_crystal_a', cornerShardGeo, matCoreSolid);
    cornerShardA.position.set(L.plinthW2 * 0.48, L.plinthTopY + 0.018 * S, L.plinthD2 * 0.34);
    cornerShardA.scale.set(0.75, 1.45, 0.75);
    cornerShardA.rotation.set(0.18, 0.42, -0.22);
    totemGroup.add(cornerShardA);

    const cornerShardB = makeMesh('ward_plinth_crystal_b', cornerShardGeo, matCoreSolid);
    cornerShardB.position.set(L.plinthW2 * 0.56, L.plinthTopY - 0.012 * S, L.plinthD2 * 0.22);
    cornerShardB.scale.set(0.55, 1.05, 0.55);
    cornerShardB.rotation.set(-0.14, 0.85, -0.36);
    totemGroup.add(cornerShardB);
    cornerShardGeo.dispose();

    // 3. Carved Totem Pillar Shaft, Bronze Collars & Guardian Recessed Rune Plaques
    const shaftGeo = makeRoundedBox(L.shaftW, L.shaftH, L.shaftD, 0.032 * S, { segments: 2, smoothness: 2.35, taper: 0.84 });
    const shaftMesh = markNamedPart(makeMesh('ward_totem_shaft', shaftGeo, matWood));
    shaftMesh.position.set(0, L.plinthTopY - 0.02 * S + L.shaftH * 0.5, 0);
    totemGroup.add(shaftMesh);
    shaftGeo.dispose();

    const lowerCollarGeo = makeRoundedBox(L.shaftW * 1.12, 0.068 * S, L.shaftD * 1.12, 0.016 * S, { segments: 2, smoothness: 2.2 });
    const lowerCollar = markNamedPart(makeMesh('ward_collar_lower', lowerCollarGeo, matBrass));
    lowerCollar.position.set(0, L.plinthTopY + 0.095 * S, 0);
    totemGroup.add(lowerCollar);
    lowerCollarGeo.dispose();

    const upperCollarGeo = makeRoundedBox(L.shaftW * 1.04, 0.072 * S, L.shaftD * 1.04, 0.016 * S, { segments: 2, smoothness: 2.2 });
    const upperCollar = markNamedPart(makeMesh('ward_collar_upper', upperCollarGeo, matBrass));
    upperCollar.position.set(0, L.pillarTopY - 0.085 * S, 0);
    totemGroup.add(upperCollar);
    upperCollarGeo.dispose();

    const rivetGeo = new THREE.SphereGeometry(0.014 * S, 8, 6);
    for (const [cy, halfW, halfD, tag] of [
        [L.plinthTopY + 0.095 * S, L.shaftW * 0.56, L.shaftD * 0.56, 'lo'],
        [L.pillarTopY - 0.085 * S, L.shaftW * 0.52, L.shaftD * 0.52, 'hi']
    ]) {
        for (let r = 0; r < 4; r++) {
            const sx = r < 2 ? (r === 0 ? -1 : 1) * halfW * 0.55 : (r === 2 ? -1 : 1) * halfW;
            const sz = r < 2 ? (r === 0 ? 1 : -1) * halfD : 0;
            const rv = makeMesh(`ward_rivet_${tag}_${r + 1}`, rivetGeo, matIron);
            rv.position.set(sx, cy, sz);
            totemGroup.add(rv);
        }
    }
    rivetGeo.dispose();

    // Recessed rune housings + glowing rune inlays on front (+Z) and back (-Z)
    const panelW = L.shaftW * 0.58;
    const panelH = L.shaftH * 0.48;
    const panelD = 0.042 * S;
    const panelRecess = 0.014 * S;
    const panelGeoF = makeRecessedPanel(panelW, panelH, panelD, 0.022 * S, panelRecess, 0.006 * S, { upAxis: '+z' });
    const panelGeoB = makeRecessedPanel(panelW, panelH, panelD, 0.022 * S, panelRecess, 0.006 * S, { upAxis: '-z' });
    const runeBarGeo = makeRoundedBox(panelW * 0.34, panelH * 0.68, 0.016 * S, 0.005 * S, { segments: 1, smoothness: 2.0 });

    const panelFront = markNamedPart(makeMesh('ward_rune_panel_front', panelGeoF, matWoodDark));
    panelFront.position.set(0, L.pillarMidY, L.shaftD * 0.5 + 0.004 * S);
    totemGroup.add(panelFront);

    const runeBarFront = makeMesh('ward_rune_inlay_front', runeBarGeo, matCoreSolid, false);
    runeBarFront.position.set(0, L.pillarMidY, L.shaftD * 0.5 + 0.004 * S + panelD * 0.5 - panelRecess + 0.006 * S);
    totemGroup.add(runeBarFront);

    const panelBack = markNamedPart(makeMesh('ward_rune_panel_back', panelGeoB, matWoodDark));
    panelBack.position.set(0, L.pillarMidY, -(L.shaftD * 0.5 + 0.004 * S));
    totemGroup.add(panelBack);

    const runeBarBack = makeMesh('ward_rune_inlay_back', runeBarGeo, matCoreSolid, false);
    runeBarBack.position.set(0, L.pillarMidY, -(L.shaftD * 0.5 + 0.004 * S + panelD * 0.5 - panelRecess + 0.006 * S));
    totemGroup.add(runeBarBack);

    panelGeoF.dispose();
    panelGeoB.dispose();
    runeBarGeo.dispose();

    // Sculpted guardian brow hoods above front & back rune panels
    const browGeo = makeRoundedBox(L.shaftW * 0.82, 0.048 * S, 0.062 * S, 0.014 * S, { segments: 2, smoothness: 2.3 });
    for (const [idx, sgn] of [1, -1].entries()) {
        const brow = makeMesh(`ward_guardian_brow_${idx === 0 ? 'front' : 'back'}`, browGeo, matWoodDark);
        brow.position.set(0, L.pillarMidY + panelH * 0.5 + 0.026 * S, sgn * (L.shaftD * 0.49));
        brow.rotation.x = sgn * 0.16;
        totemGroup.add(brow);
    }
    browGeo.dispose();

    // Asymmetric wrapped cloth talisman ribbon + hanging ward bell on right (-X)
    const ribbonGeo = wrapRibbonOnSurface(
        (y) => {
            const t = (y - L.plinthTopY) / L.shaftH;
            return (L.shaftW * 0.56) * (1 - 0.14 * t);
        },
        L.plinthTopY + 0.16 * S,
        L.pillarTopY - 0.15 * S,
        { turns: 1.65, samples: 34, thickness: 0.014 * S, width: 0.042 * S, embed: 0.004 * S, startDeg: 25, profile: 'strap' }
    );
    const ribbonMesh = markNamedPart(makeMesh('ward_talisman_wrap', ribbonGeo, matCloth));
    totemGroup.add(ribbonMesh);
    ribbonGeo.dispose();

    const charmPivot = makeOffsetGroup(totemGroup, 'ward_charm_offset', [0.06, 0, -0.18], [-(L.shaftW * 0.54), L.pillarTopY - 0.10 * S, 0.03 * S]);
    const cordGeo = makeTaperedTube([[0, 0, 0], [-0.025 * S, -0.075 * S, 0.01 * S], [-0.032 * S, -0.15 * S, 0.015 * S]], 0.008 * S, 8, 6);
    const cordMesh = makeMesh('ward_charm_cord', cordGeo, matCloth);
    charmPivot.add(cordMesh);
    cordGeo.dispose();

    const bellGeo = makeLatheProfile([
        [0, 0],
        [0.034 * S, 0],
        [0.028 * S, 0.042 * S],
        [0.016 * S, 0.068 * S],
        [0, 0.072 * S]
    ], 14);
    const bellMesh = markNamedPart(makeMesh('ward_charm_bell', bellGeo, matBrass));
    bellMesh.position.set(-0.032 * S, -0.215 * S, 0.015 * S);
    charmPivot.add(bellMesh);
    bellGeo.dispose();

    // 4. Optional Sculpted Totem Wing-Fins (Structure Knob)
    if (L.hasWingFins) {
        const wingPts = [
            [-0.03 * S, -0.11 * S],
            [0.24 * S, -0.04 * S],
            [0.32 * S, 0.08 * S],
            [0.26 * S, 0.19 * S],
            [0.10 * S, 0.14 * S],
            [-0.03 * S, 0.12 * S]
        ];
        const wingGeo = makeBeveledExtrude(wingPts, 0.044 * S, 0.012 * S, { cornerRadius: 0.016 * S, bevelSegments: 2 });
        const trimPts = [
            [0.01 * S, -0.05 * S],
            [0.19 * S, 0.02 * S],
            [0.21 * S, 0.09 * S],
            [0.01 * S, 0.05 * S]
        ];
        const wingTrimGeo = makeBeveledExtrude(trimPts, 0.056 * S, 0.006 * S, { cornerRadius: 0.008 * S, bevelSegments: 1 });

        for (const [idx, sgn] of [1, -1].entries()) {
            const sideTag = idx === 0 ? 'l' : 'r';
            const wingHolder = makeOffsetGroup(totemGroup, `ward_wing_${sideTag}_offset`, [0, sgn === 1 ? 0 : Math.PI, sgn * 0.06], [sgn * L.shaftW * 0.44, L.pillarTopY - 0.18 * S, 0]);
            const wMesh = markNamedPart(makeMesh(`ward_wing_fin_${sideTag}`, wingGeo, matWood));
            wingHolder.add(wMesh);

            const wtMesh = makeMesh(`ward_wing_trim_${sideTag}`, wingTrimGeo, matBrass);
            wingHolder.add(wtMesh);
        }
        wingGeo.dispose();
        wingTrimGeo.dispose();
    } else {
        const handleGeo = makeTaperedTube([
            [0, -0.06 * S, 0],
            [0.065 * S, -0.02 * S, 0],
            [0.065 * S, 0.04 * S, 0],
            [0, 0.07 * S, 0]
        ], 0.016 * S, 10, 8);
        for (const [idx, sgn] of [1, -1].entries()) {
            const hMesh = makeMesh(`ward_side_scroll_${idx === 0 ? 'l' : 'r'}`, handleGeo, matBrass);
            hMesh.position.set(sgn * L.shaftW * 0.44, L.pillarTopY - 0.16 * S, 0);
            if (sgn === -1) hMesh.rotation.y = Math.PI;
            totemGroup.add(hMesh);
        }
        handleGeo.dispose();
    }

    // 5. Crown Pedestal Cap & Twin Crescent Eye-Cradle Prongs
    const capGeo = makeLatheProfile([
        [0, 0],
        [L.shaftW * 0.64, 0],
        [L.shaftW * 0.58, 0.055 * S],
        [L.shaftW * 0.42, 0.088 * S],
        [0, 0.094 * S]
    ], 16);
    const capMesh = markNamedPart(makeMesh('ward_crown_cap', capGeo, matIron));
    capMesh.position.set(0, L.crownBaseY - 0.015 * S, 0);
    totemGroup.add(capMesh);
    capGeo.dispose();

    for (const [idx, sgn] of [1, -1].entries()) {
        const hornPts = [
            [sgn * 0.07 * S, L.crownBaseY + 0.04 * S, 0],
            [sgn * 0.22 * S, L.crownBaseY + 0.14 * S, 0],
            [sgn * 0.25 * S, L.eyeY + 0.02 * S, 0],
            [sgn * 0.19 * S, L.eyeY + 0.16 * S, 0]
        ];
        const hornGeo = makeTaperedTube(hornPts, [0.032 * S, 0.026 * S, 0.020 * S, 0.011 * S], 14, 8);
        const hornMesh = markNamedPart(makeMesh(`ward_cradle_prong_${idx === 0 ? 'l' : 'r'}`, hornGeo, matBrass));
        totemGroup.add(hornMesh);
        hornGeo.dispose();
    }

    // 6. Floating All-Seeing Vision Eye Assembly (float_pivot -> core_pivot)
    const floatPivot = markNamedPart(mountPivotAtLocal('float_pivot', animGroup, [0, L.eyeY, 0], {
        role: 'vfx_bobber',
        kind: 'prismatic_slide',
        axes: ['y'],
        limitsMeters: { y: [-0.07 * S, 0.07 * S] },
        idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0.05 * S, bobHz: 0.85 }
    }));

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', floatPivot, [0, 0, 0], {
        role: 'energy_core',
        order: 'XYZ',
        axes: ['y'],
        idleMotion: { spinRpm: 22, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    // Dark-iron & brass eye bezel arches framing the glowing eye core (daylight readability)
    for (const [idx, sgn] of [1, -1].entries()) {
        const lidPts = [
            [-L.rEye * 1.48, 0, 0],
            [-L.rEye * 0.85, sgn * L.rEye * 1.04, 0],
            [0, sgn * L.rEye * 1.24, 0],
            [L.rEye * 0.85, sgn * L.rEye * 1.04, 0],
            [L.rEye * 1.48, 0, 0]
        ];
        const lidGeo = makeTaperedTube(lidPts, [0.014 * S, 0.024 * S, 0.028 * S, 0.024 * S, 0.014 * S], 16, 8);
        const lidMesh = markNamedPart(makeMesh(`ward_eye_bezel_${idx === 0 ? 'top' : 'bot'}`, lidGeo, matIron));
        lidMesh.userData.allowFloat = true;
        corePivot.add(lidMesh);
        lidGeo.dispose();
    }

    // Single Volumetric Dual-Shell (opaque core + 1 outer BLEND halo)
    const eyeOrbGeo = makeFaceted(new THREE.IcosahedronGeometry(L.rEye, 2));
    const eyeShell = makeVolumetricShellPair('ward_eye_orb', eyeOrbGeo, matCoreSolid, matHaloBlend, { coreScale: 0.76 });
    eyeShell.coreMesh.userData.allowFloat = true;
    eyeShell.haloMesh.userData.allowFloat = true;
    corePivot.add(eyeShell.group);
    eyeOrbGeo.dispose();

    // Sculpted vertical slit pupils on front (+Z) and back (-Z) of the core
    const pupilGeo = makeRoundedBox(0.036 * S, L.rEye * 1.15, 0.026 * S, 0.010 * S, { segments: 1, smoothness: 2.4 });
    for (const [idx, sgn] of [1, -1].entries()) {
        const pupil = makeMesh(`ward_eye_pupil_${idx === 0 ? 'front' : 'back'}`, pupilGeo, matPupil, false);
        pupil.position.set(0, 0, sgn * (L.rEye * 0.74));
        pupil.userData.allowFloat = true;
        corePivot.add(pupil);
    }
    pupilGeo.dispose();

    // 4 orbiting crystal motes around the watching eye
    const moteGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.034 * S, 0)));
    for (let m = 0; m < 4; m++) {
        const ma = (m / 4) * Math.PI * 2 + 0.4;
        const mote = makeMesh(`ward_eye_mote_${m + 1}`, moteGeo, matCoreSolid, false);
        mote.position.set(Math.cos(ma) * 0.27 * S, (m % 2 === 0 ? 0.11 : -0.11) * S, Math.sin(ma) * 0.27 * S);
        mote.userData.allowFloat = true;
        floatPivot.add(mote);
    }
    moteGeo.dispose();

    // 7. Counter-Rotating Outer Rune Ring & Orbiting Faceted Rune Stones
    const ringOuterPivot = markNamedPart(mountPivotAtLocal('ring_outer_pivot', animGroup, [0, L.backingH + 0.008 * S, 0], {
        role: 'vfx_spinner',
        order: 'XYZ',
        axes: ['y'],
        idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    if (L.hasVisionRing) {
        const groundRuneGeo = new THREE.RingGeometry(L.rRingInner * 0.92, L.rRingOuter, 32);
        groundRuneGeo.rotateX(-Math.PI * 0.5);
        const groundRune = markNamedPart(makeMesh('ward_ground_vision_ring', groundRuneGeo, matRuneMask, false));
        groundRune.userData.allowFloat = true;
        ringOuterPivot.add(groundRune);
        groundRuneGeo.dispose();
    }

    const shardGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.072 * S, 0)));
    for (let i = 0; i < L.shardCount; i++) {
        const ang = (i / L.shardCount) * Math.PI * 2;
        const jitterY = (rand() - 0.5) * 0.04 * S;
        const sh = makeMesh(`ward_orbit_shard_${i + 1}`, shardGeo, matStone);
        sh.position.set(
            Math.cos(ang) * L.rShardOrbit,
            (0.24 + (i % 2) * 0.18) * S + jitterY,
            Math.sin(ang) * L.rShardOrbit
        );
        sh.scale.set(0.75, 1.35, 0.75);
        sh.rotation.set(0.22, ang, 0.15);
        sh.userData.allowFloat = true;
        ringOuterPivot.add(sh);
    }
    shardGeo.dispose();

    // 8. Counter-Rotating Inner Vision Scan Arcs around the Eye Crown
    const ringInnerPivot = markNamedPart(mountPivotAtLocal('ring_inner_pivot', animGroup, [0, L.eyeY, 0], {
        role: 'vfx_spinner',
        order: 'XYZ',
        axes: ['y'],
        idleMotion: { spinRpm: -20, spinAxis: 'y', bobAmpMeters: 0.03 * S, bobHz: 0.8 }
    }));

    if (L.hasVisionRing) {
        for (let a = 0; a < 3; a++) {
            const arcGeo = makeShockwaveRingGeo(L.rRingInner * 0.88, L.rRingInner * 1.16, 0.08 * S, {
                arcDeg: 102, startDeg: a * 120, waveCount: 3
            });
            const arcMesh = makeMesh(`ward_scan_arc_${a + 1}`, arcGeo, matGlyphMask, false);
            arcMesh.userData.allowFloat = true;
            ringInnerPivot.add(arcMesh);
            arcGeo.dispose();
        }
    } else {
        const haloRingGeo = makeShockwaveRingGeo(L.rEye * 1.62, L.rEye * 1.92, 0.045 * S, {
            arcDeg: 110, startDeg: 0, waveCount: 2
        });
        for (let a = 0; a < 2; a++) {
            const miniArc = makeMesh(`ward_crown_arc_${a + 1}`, haloRingGeo, matGlyphMask, false);
            miniArc.rotation.y = a * Math.PI;
            miniArc.userData.allowFloat = true;
            ringInnerPivot.add(miniArc);
        }
        haloRingGeo.dispose();
    }

    // 9. Sockets & Analytical Colliders
    addSocket('vfx_origin', animGroup, [0, L.eyeY, 0], [0, 0, 0], { accepts: ['vfx_status'] });

    addAutoCollider(totemGroup, { name: 'col_ward_totem_body', type: 'box', parentNode: animGroup, layer: 'prop' });
    addCollider({
        name: 'col_ward_eye_crown',
        type: 'sphere',
        parentNode: animGroup,
        center: [0, L.eyeY, 0],
        radius: L.rEye * 1.75,
        layer: 'prop'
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