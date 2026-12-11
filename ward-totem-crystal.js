// Asset: ward_totem_crystal | Pack: world_signifier_pack | OpenPoly3D V1.0 Recipe
// Sculpted stone-and-brass arcane vision ward totem with floating faceted crystal core,
// counter-rotating MASK rune rings, tethered energy arcs, and daylight-safe dark plinth backing.

export const meta = {
    id: 'ward_totem_crystal',
    name: 'Ward Totem Crystal',
    pack: 'world_signifier_pack',
    archetype: 'vfx_signifier',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.95, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['vision_ward', 'rotary_rune', 'night_beacon', 'world_signifier'],
    sceneTags: ['ward', 'totem', 'crystal', 'arcane', 'beacon', 'fantasy', 'signifier'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'arcane_cyan', options: ['arcane_cyan', 'emerald_ward', 'solar_amber', 'void_amethyst'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.80, max: 1.25, step: 0.15 },
        prongCount: { type: 'number', group: 'structure', default: 4, min: 3, max: 6, step: 1 },
        hasWardVeil: { type: 'boolean', group: 'structure', default: true },
        hasOrbitShards: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Arcane Ward Totem',
            values: { colorway: 'arcane_cyan', accentColor: '', scale: 1.0, prongCount: 4, hasWardVeil: true, hasOrbitShards: true, nightMode: false }
        },
        compact_min: {
            label: 'Compact Scout Ward',
            values: { colorway: 'emerald_ward', accentColor: '', scale: 0.8, prongCount: 3, hasWardVeil: false, hasOrbitShards: false, nightMode: false }
        },
        grand_max: {
            label: 'Grand Solar Sanctum Ward',
            values: { colorway: 'solar_amber', accentColor: '', scale: 1.25, prongCount: 6, hasWardVeil: true, hasOrbitShards: true, nightMode: false }
        },
        night_or_state: {
            label: 'Night Void Sentinel',
            values: { colorway: 'void_amethyst', accentColor: '#C04DFF', scale: 1.05, prongCount: 4, hasWardVeil: true, hasOrbitShards: true, nightMode: true }
        },
        alt_silhouette: {
            label: 'Emerald Five-Prong Ward',
            values: { colorway: 'emerald_ward', accentColor: '#38F2A6', scale: 1.1, prongCount: 5, hasWardVeil: false, hasOrbitShards: true, nightMode: false }
        }
    },
    relatedAssets: ['golden_arcane_vortex_rune', 'arcane_waypoint_obelisk', 'healing_shrine_totem', 'mana_crystal_cluster'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeGroup, mountPivotAtLocal,
        makeRoundedBox, makeLatheProfile, makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
        makeVfxAlphaGradient, makeVolumetricShellPair, makeShockwaveRingGeo, makeErodedVortexGeo, makeLightningBoltGeo,
        makeCanvasDecal, mountSurfaceDecal, inferPropVfxRoleProfile,
        registerMaterialEffect, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['arcane_cyan', 'emerald_ward', 'solar_amber', 'void_amethyst'], 'arcane_cyan');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const scaleVal = clamp(options.scale, 0.80, 1.25, 1.0);
    const prongCount = clampInt(options.prongCount, 3, 6, 4);
    const hasWardVeil = options.hasWardVeil !== undefined ? Boolean(options.hasWardVeil) : true;
    const hasOrbitShards = options.hasOrbitShards !== undefined ? Boolean(options.hasOrbitShards) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, scale: scaleVal, prongCount, hasWardVeil, hasOrbitShards, nightMode });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags
    });

    const PALETTES = {
        arcane_cyan: {
            ramp: ['#FFFFFF', '#99F6FF', '#00A8FF', '#121E54'],
            glow: '#00E5FF',
            stone: '#525C6E',
            wood: '#7C5130',
            brass: '#D4A24C'
        },
        emerald_ward: {
            ramp: ['#FFFFFF', '#B2FFD6', '#1ED68A', '#0C3D2E'],
            glow: '#2EFF9B',
            stone: '#4D5B56',
            wood: '#6E4A2A',
            brass: '#C9A452'
        },
        solar_amber: {
            ramp: ['#FFFFFF', '#FFF2A6', '#FF9E2C', '#5C2C08'],
            glow: '#FFB338',
            stone: '#5D564B',
            wood: '#85532E',
            brass: '#E0B04B'
        },
        void_amethyst: {
            ramp: ['#FFF2FF', '#E299FF', '#9B38FF', '#280B4A'],
            glow: '#C04DFF',
            stone: '#464159',
            wood: '#5A3A47',
            brass: '#C49A6C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.arcane_cyan;
    const glowHex = resolveHex(accentColor, pal.glow);

    const S = scaleVal;
    const L = strictLayout({
        S,
        rRingOuter: 0.78 * S,
        rRingInner: 0.44 * S,
        backingH: 0.022 * S,
        plinthLowerH: 0.24 * S,
        rPlinthBot: 0.34 * S,
        rPlinthMid: 0.26 * S,
        woodDrumH: 0.16 * S,
        rWoodDrum: 0.215 * S,
        plinthUpperH: 0.18 * S,
        rCradleTop: 0.31 * S,
        cradleTopY: 0.56 * S,
        prongBaseR: 0.265 * S,
        prongMidR: 0.355 * S,
        prongTipR: 0.235 * S,
        prongTipY: 1.24 * S,
        coreY: 1.12 * S,
        rCrystal: 0.165 * S,
        crystalHalfH: 0.31 * S,
        veilH: 0.96 * S,
        bobAmp: Math.min(0.065 * S, (roleProfile.idleMotion?.bobAmpMeters || 0.05) * S)
    });

    const texRune = makeVfxAlphaGradient('rune_ring', { size: 128, steps: 4, colorRamp: pal.ramp });
    const texGlyph = makeVfxAlphaGradient('arcane_glyph_band', { size: 128, wrap: 'repeat', steps: 4, colorRamp: pal.ramp });
    const texVeil = makeVfxAlphaGradient('stylized_flame', { size: 128, wrap: 'repeat', steps: 4, colorRamp: pal.ramp });

    const matBacking = makeMat('mat_totem_backing', 'stone_mineral', {
        color: '#191E28', roughness: 0.90, metalness: 0.04, weathering: 'subtle'
    });
    const matStone = makeMat('mat_totem_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.86, metalness: 0.04, microTexture: true, microKind: 'stone', weathering: 'subtle'
    });
    const matWood = makeMat('mat_totem_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.72, metalness: 0.03, microTexture: true, microKind: 'wood', weathering: 'subtle'
    });
    const matBrass = makeMat('mat_totem_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.86, weathering: 'subtle'
    });
    const matIron = makeMat('mat_totem_iron', 'secondary_trim', {
        color: '#3A414A', roughness: 0.36, metalness: 0.54, hdrMetalness: 0.82, weathering: 'subtle'
    });
    const matCrystalCore = makeMat('mat_crystal_core', 'emissive_core', {
        color: '#F5FDFF', roughness: 0.10, metalness: 0.14,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.75 : 0.95,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.95,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.75, nightUseAccent: true
    });
    const matCrystalHalo = makeMat('mat_crystal_halo', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.0, transparent: true, opacity: 0.34,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.65,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.65,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });
    const matRuneMask = makeMat('mat_rune_mask', 'emissive_core', {
        color: '#FFFFFF', map: texRune, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.20, metalness: 0.0,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.60 : 0.80,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.80,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.60, nightUseAccent: true
    });
    const matGlyphMask = makeMat('mat_glyph_mask', 'emissive_core', {
        color: '#FFFFFF', map: texGlyph, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.20, metalness: 0.0,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.72,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.72,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.50, nightUseAccent: true
    });
    const matVeilMask = makeMat('mat_veil_mask', 'emissive_core', {
        color: '#FFFFFF', map: texVeil, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.22, metalness: 0.0,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.68,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.68,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });
    const matArcBeam = makeMat('mat_arc_beam', 'emissive_core', {
        color: '#FFFFFF', roughness: 0.16, metalness: 0.0,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.85,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.85,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });

    const matSigilDecal = makeCanvasDecal('mat_totem_sigil_decal', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const r = w * 0.44;
        ctx.fillStyle = '#1E2430';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = pal.brass;
        ctx.lineWidth = w * 0.05;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.88, 0, Math.PI * 2);
        ctx.stroke();
        ctx.strokeStyle = glowHex;
        ctx.lineWidth = w * 0.036;
        ctx.beginPath();
        ctx.moveTo(cx, cy - r * 0.62);
        ctx.lineTo(cx + r * 0.44, cy);
        ctx.lineTo(cx, cy + r * 0.62);
        ctx.lineTo(cx - r * 0.44, cy);
        ctx.closePath();
        ctx.stroke();
        ctx.fillStyle = '#FFFFFF';
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.16, 0, Math.PI * 2);
        ctx.fill();
    }, {
        size: 256, clipCircle: true, roughness: 0.35, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.2 : 0.45,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.45,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.2, nightUseAccent: true
    });

    registerMaterialEffect(matGlyphMask, { scrollUV: [0.35, 0], pulseHz: 1.4, pulseAmpRange: [0.75, 1.30] });
    registerMaterialEffect(matVeilMask, { scrollUV: [0, -1.15], pulseHz: 1.7, pulseAmpRange: [0.72, 1.32] });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.arcane_cyan;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_totem_stone) matByName.mat_totem_stone.color.set(p.stone);
        if (matByName.mat_totem_wood) matByName.mat_totem_wood.color.set(p.wood);
        if (matByName.mat_totem_brass) matByName.mat_totem_brass.color.set(p.brass);
        for (const [mName, dInt, nInt] of [
            ['mat_crystal_core', 0.95, 1.75],
            ['mat_crystal_halo', 0.65, 1.35],
            ['mat_rune_mask', 0.80, 1.60],
            ['mat_glyph_mask', 0.72, 1.50],
            ['mat_veil_mask', 0.68, 1.45],
            ['mat_arc_beam', 0.85, 1.65],
            ['mat_totem_sigil_decal', 0.45, 1.20]
        ]) {
            if (matByName[mName]) {
                setDayEmissive(matByName[mName], g, dInt);
                setNightEmissive(matByName[mName], g, nInt);
            }
        }
    });

    const baseGroup = makeGroup('totem_pedestal_group');
    animGroup.add(baseGroup);

    const backingGeo = makeLatheProfile([
        [0, 0],
        [L.rRingOuter * 1.05, 0],
        [L.rRingOuter * 1.03, L.backingH],
        [L.rPlinthBot * 0.92, L.backingH],
        [0, L.backingH * 0.85]
    ], 24);
    const backingMesh = markNamedPart(makeMesh('totem_daylight_backing', backingGeo, matBacking));
    baseGroup.add(backingMesh);
    backingGeo.dispose();

    const plinthLowerGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, L.backingH * 0.5],
        [L.rPlinthBot, L.backingH * 0.5],
        [L.rPlinthBot * 0.96, L.backingH + L.plinthLowerH * 0.32],
        [L.rPlinthMid, L.backingH + L.plinthLowerH],
        [0, L.backingH + L.plinthLowerH]
    ], 8)));
    const plinthLower = markNamedPart(makeMesh('totem_plinth_lower', plinthLowerGeo, matStone));
    baseGroup.add(plinthLower);
    plinthLowerGeo.dispose();

    const collarLowY = L.backingH + L.plinthLowerH - 0.015 * S;
    const collarLowGeo = makeLatheProfile([
        [0, collarLowY],
        [L.rPlinthMid * 1.06, collarLowY],
        [L.rPlinthMid * 1.08, collarLowY + 0.022 * S],
        [L.rPlinthMid * 1.02, collarLowY + 0.044 * S],
        [0, collarLowY + 0.044 * S]
    ], 20);
    const collarLow = makeMesh('totem_brass_collar_lower', collarLowGeo, matBrass);
    baseGroup.add(collarLow);
    collarLowGeo.dispose();

    const woodY0 = L.backingH + L.plinthLowerH - 0.01 * S;
    const woodY1 = woodY0 + L.woodDrumH;
    const woodGeo = makeLatheProfile([
        [0, woodY0],
        [L.rWoodDrum * 1.04, woodY0],
        [L.rWoodDrum * 0.94, woodY0 + L.woodDrumH * 0.5],
        [L.rWoodDrum * 1.06, woodY1],
        [0, woodY1]
    ], 16);
    const woodDrum = markNamedPart(makeMesh('totem_wood_drum', woodGeo, matWood));
    baseGroup.add(woodDrum);
    woodGeo.dispose();

    const upperY0 = woodY1 - 0.015 * S;
    const upperY1 = L.cradleTopY;
    const plinthUpperGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, upperY0],
        [L.rWoodDrum * 1.12, upperY0],
        [L.rCradleTop, upperY0 + (upperY1 - upperY0) * 0.68],
        [L.rCradleTop * 0.92, upperY1],
        [L.rCradleTop * 0.52, upperY1 - 0.045 * S],
        [0, upperY1 - 0.05 * S]
    ], 8)));
    const plinthUpper = markNamedPart(makeMesh('totem_cradle_bowl', plinthUpperGeo, matStone));
    baseGroup.add(plinthUpper);
    plinthUpperGeo.dispose();

    const collarHighGeo = makeLatheProfile([
        [0, upperY0 - 0.008 * S],
        [L.rWoodDrum * 1.16, upperY0 - 0.008 * S],
        [L.rWoodDrum * 1.19, upperY0 + 0.014 * S],
        [L.rWoodDrum * 1.13, upperY0 + 0.036 * S],
        [0, upperY0 + 0.036 * S]
    ], 20);
    const collarHigh = makeMesh('totem_brass_collar_upper', collarHighGeo, matBrass);
    baseGroup.add(collarHigh);
    collarHighGeo.dispose();

    const medY = woodY0 + L.woodDrumH * 0.5;
    const medGeo = makeLatheProfile([
        [0, 0],
        [0.088 * S, 0],
        [0.092 * S, 0.014 * S],
        [0.080 * S, 0.026 * S],
        [0, 0.026 * S]
    ], 18);
    for (const [tag, zSign, rotX, face] of [
        ['front', 1, Math.PI * 0.5, '+z'],
        ['back', -1, -Math.PI * 0.5, '-z']
    ]) {
        const med = makeMesh(`totem_medallion_${tag}`, medGeo, matBrass);
        med.position.set(0, medY, zSign * (L.rWoodDrum * 0.92));
        med.rotation.x = rotX;
        baseGroup.add(med);
        mountSurfaceDecal(`totem_sigil_${tag}`, med, matSigilDecal, [0.145 * S, 0.145 * S], {
            face, shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: baseGroup
        });
    }
    medGeo.dispose();

    const clampGeo = makeRoundedBox(0.085 * S, 0.075 * S, 0.095 * S, 0.014 * S, 2);
    const finialGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.042 * S, 0)));
    const rivetGeo = new THREE.CylinderGeometry(0.012 * S, 0.012 * S, 0.022 * S, 8);
    const prongGroup = makeGroup('totem_prongs_group');
    baseGroup.add(prongGroup);

    for (let i = 0; i < prongCount; i++) {
        const ang = (i / prongCount) * Math.PI * 2 + Math.PI / prongCount;
        const ca = Math.cos(ang);
        const sa = Math.sin(ang);
        const tilt = (rand() - 0.5) * 0.04;

        const pts = [
            [ca * L.prongBaseR, L.cradleTopY - 0.06 * S, sa * L.prongBaseR],
            [ca * L.prongMidR, L.cradleTopY + 0.24 * S, sa * L.prongMidR],
            [ca * (L.prongMidR * 0.92), L.cradleTopY + 0.50 * S, sa * (L.prongMidR * 0.92)],
            [ca * L.prongTipR, L.prongTipY, sa * L.prongTipR]
        ];
        const prongGeo = bakeConvexEdgeHighlight(makeFaceted(makeTaperedTube(
            pts,
            [0.056 * S, 0.048 * S, 0.038 * S, 0.022 * S],
            10,
            6,
            { profile: 'rect', squareness: 0.65, capEnds: true }
        )));
        const prongMesh = makeMesh(`totem_prong_${i + 1}`, prongGeo, matStone);
        prongMesh.rotation.z = tilt;
        prongGroup.add(prongMesh);
        prongGeo.dispose();

        const clampMesh = makeMesh(`totem_prong_clamp_${i + 1}`, clampGeo, matIron);
        clampMesh.position.set(ca * (L.prongBaseR + 0.02 * S), L.cradleTopY - 0.01 * S, sa * (L.prongBaseR + 0.02 * S));
        clampMesh.rotation.y = -ang;
        prongGroup.add(clampMesh);

        const rivet = makeMesh(`totem_prong_rivet_${i + 1}`, rivetGeo, matBrass);
        rivet.position.set(ca * (L.prongBaseR + 0.064 * S), L.cradleTopY - 0.01 * S, sa * (L.prongBaseR + 0.064 * S));
        rivet.rotation.set(0, -ang, Math.PI * 0.5);
        prongGroup.add(rivet);

        const finial = makeMesh(`totem_prong_finial_${i + 1}`, finialGeo, matBrass);
        finial.position.set(ca * L.prongTipR, L.prongTipY + 0.018 * S, sa * L.prongTipR);
        finial.rotation.y = -ang;
        prongGroup.add(finial);

        const pStart = [ca * (L.prongTipR * 0.94), L.prongTipY - 0.01 * S, sa * (L.prongTipR * 0.94)];
        const pEnd = [ca * (L.rCrystal * 0.85), L.coreY + (i % 2 === 0 ? 0.04 : -0.04) * S, sa * (L.rCrystal * 0.85)];
        const arcGeo = makeLightningBoltGeo(pStart, pEnd, {
            segments: 6, jaggedness: 0.028 * S, radius: 0.009 * S, branches: 1, seed: 41 + i * 17
        });
        const arcMesh = makeMesh(`totem_energy_tether_${i + 1}`, arcGeo, matArcBeam, false);
        arcMesh.userData.allowFloat = true;
        prongGroup.add(arcMesh);
        arcGeo.dispose();
    }
    clampGeo.dispose();
    finialGeo.dispose();
    rivetGeo.dispose();

    const ringOuterPivot = markNamedPart(mountPivotAtLocal('ring_outer_pivot', animGroup, [0, L.backingH + 0.008 * S, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    const outerDiscGeo = new THREE.RingGeometry(L.rPlinthBot * 1.12, L.rRingOuter, 28);
    outerDiscGeo.rotateX(-Math.PI * 0.5);
    const outerDisc = makeMesh('ward_ground_rune_disc', outerDiscGeo, matRuneMask, false);
    outerDisc.userData.allowFloat = true;
    ringOuterPivot.add(outerDisc);
    outerDiscGeo.dispose();

    const runeStoneGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.068 * S, 0)));
    for (let s = 0; s < 4; s++) {
        const sa = (s / 4) * Math.PI * 2 + Math.PI * 0.25;
        const st = makeMesh(`ward_outer_rune_stone_${s + 1}`, runeStoneGeo, matStone);
        st.position.set(Math.cos(sa) * L.rRingOuter * 0.86, 0.14 * S + (s % 2) * 0.08 * S, Math.sin(sa) * L.rRingOuter * 0.86);
        st.rotation.set(0.22, sa, 0.16);
        st.scale.set(0.85, 1.45, 0.85);
        st.userData.allowFloat = true;
        ringOuterPivot.add(st);
    }
    runeStoneGeo.dispose();

    const floatPivot = markNamedPart(mountPivotAtLocal('float_pivot', animGroup, [0, L.coreY, 0], {
        role: 'vfx_bobber', kind: 'prismatic_slide', axes: ['y'],
        limitsMeters: { y: [-L.bobAmp, L.bobAmp] },
        idleMotion: { spinRpm: 0, spinAxis: 'y', bobAmpMeters: L.bobAmp, bobHz: 0.85 }
    }));

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', floatPivot, [0, 0, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 18, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    const crystalGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, -L.crystalHalfH],
        [L.rCrystal * 0.78, -L.crystalHalfH * 0.34],
        [L.rCrystal, 0.02 * S],
        [L.rCrystal * 0.72, L.crystalHalfH * 0.44],
        [0, L.crystalHalfH]
    ], 6)));
    const crystalPair = makeVolumetricShellPair('ward_crystal_core', crystalGeo, matCrystalCore, matCrystalHalo, {
        coreScale: 0.76
    });
    crystalPair.coreMesh.userData.allowFloat = true;
    crystalPair.haloMesh.userData.allowFloat = true;
    corePivot.add(crystalPair.group);
    crystalGeo.dispose();

    const gimbalGeo = new THREE.TorusGeometry(L.rCrystal * 1.32, 0.015 * S, 8, 24);
    const gimbalRing = makeMesh('ward_crystal_gimbal', gimbalGeo, matBrass);
    gimbalRing.rotation.set(Math.PI * 0.36, 0.25, 0.18);
    gimbalRing.userData.allowFloat = true;
    corePivot.add(gimbalRing);
    gimbalGeo.dispose();

    const polarCapGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.044 * S, 0)));
    for (const [tag, yDir] of [['top', 1], ['bot', -1]]) {
        const cap = makeMesh(`ward_crystal_cap_${tag}`, polarCapGeo, matBrass);
        cap.position.set(0, yDir * (L.crystalHalfH + 0.045 * S), 0);
        cap.scale.set(0.75, 1.35, 0.75);
        cap.userData.allowFloat = true;
        corePivot.add(cap);
    }
    polarCapGeo.dispose();

    const ringInnerPivot = markNamedPart(mountPivotAtLocal('ring_inner_pivot', animGroup, [0, L.coreY, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: -20, spinAxis: 'y', bobAmpMeters: 0.03 * S, bobHz: 0.9 }
    }));

    if (hasOrbitShards) {
        for (let a = 0; a < 3; a++) {
            const arcGeo = makeShockwaveRingGeo(L.rRingInner * 0.88, L.rRingInner * 1.12, 0.095 * S, {
                arcDeg: 105, startDeg: a * 120, waveCount: 3
            });
            const arcMesh = makeMesh(`ward_glyph_arc_${a + 1}`, arcGeo, matGlyphMask, false);
            arcMesh.position.y = -0.18 * S;
            arcMesh.userData.allowFloat = true;
            ringInnerPivot.add(arcMesh);
            arcGeo.dispose();
        }

        const shardGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.052 * S, 0)));
        for (let i = 0; i < prongCount; i++) {
            const sa = (i / prongCount) * Math.PI * 2;
            const sh = makeMesh(`ward_orbit_shard_${i + 1}`, shardGeo, matCrystalCore, false);
            sh.position.set(Math.cos(sa) * L.rRingInner * 0.96, (i % 2 === 0 ? 0.14 : -0.10) * S, Math.sin(sa) * L.rRingInner * 0.96);
            sh.rotation.set(0.28, sa, 0.22);
            sh.scale.set(0.75, 1.55, 0.75);
            sh.userData.allowFloat = true;
            ringInnerPivot.add(sh);
        }
        shardGeo.dispose();
    }

    if (hasWardVeil) {
        const veilGeo = makeErodedVortexGeo(0.22 * S, 0.48 * S, L.veilH, {
            radialSeg: 20, heightSeg: 8, twistTurns: 1.15
        });
        const veilMesh = markNamedPart(makeMesh('ward_arcane_veil', veilGeo, matVeilMask, false));
        veilMesh.position.y = -L.coreY + L.cradleTopY - 0.02 * S;
        veilMesh.userData.allowFloat = true;
        ringInnerPivot.add(veilMesh);
        veilGeo.dispose();

        for (let c = 0; c < 2; c++) {
            const crownGeo = makeShockwaveRingGeo(0.22 * S, 0.34 * S, 0.07 * S, {
                arcDeg: 135, startDeg: c * 180, waveCount: 2
            });
            const crownArc = makeMesh(`ward_crown_arc_${c + 1}`, crownGeo, matGlyphMask, false);
            crownArc.position.y = L.crystalHalfH + 0.14 * S;
            crownArc.userData.allowFloat = true;
            ringInnerPivot.add(crownArc);
            crownGeo.dispose();
        }
    }

    addSocket('vfx_origin', animGroup, [0, L.coreY, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addAutoCollider(baseGroup, { name: 'col_totem_pedestal', type: 'capsule', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(animGroup, { name: 'col_ward_bounds', type: 'box', parentNode: animGroup, layer: 'prop' });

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