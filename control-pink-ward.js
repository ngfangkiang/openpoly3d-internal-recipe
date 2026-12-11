// Asset: control_pink_ward | Pack: world_signifier_pack | OpenPoly3D V1.0 Recipe
// Grounded tactical true-sight sentinel totem with sculpted pedestal, wing/prong cradle,
// counter-rotating MASK rune aura, and floating pink crystal eye core.

export const meta = {
    id: 'control_pink_ward',
    name: 'Control Pink Ward',
    pack: 'world_signifier_pack',
    archetype: 'vfx_signifier',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.05, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['ground_vfx', 'rotary_rune', 'night_beacon', 'vision_totem'],
    sceneTags: ['ward', 'pink_ward', 'control_ward', 'beacon', 'vfx', 'rune', 'magic', 'fantasy', 'moba'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 28, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'crimson_rose', options: ['crimson_rose', 'arcane_magenta', 'royal_amethyst'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        radius: { type: 'number', group: 'proportion', default: 1.0, min: 0.75, max: 1.35, step: 0.15 },
        wingStyle: { type: 'select', group: 'structure', default: 'sentinel_wings', options: ['sentinel_wings', 'arcane_prongs', 'royal_crown'] },
        hasVisionRing: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Classic Control Pink Ward',
            values: { colorway: 'crimson_rose', accentColor: '', radius: 1.0, wingStyle: 'sentinel_wings', hasVisionRing: true, nightMode: false }
        },
        compact_min: {
            label: 'Compact Field Ward',
            values: { colorway: 'arcane_magenta', accentColor: '', radius: 0.75, wingStyle: 'arcane_prongs', hasVisionRing: false, nightMode: false }
        },
        grand_max: {
            label: 'Grand Sovereign Ward',
            values: { colorway: 'royal_amethyst', accentColor: '', radius: 1.35, wingStyle: 'royal_crown', hasVisionRing: true, nightMode: false }
        },
        night_or_state: {
            label: 'Night True-Sight Surge',
            values: { colorway: 'crimson_rose', accentColor: '#FF3B6B', radius: 1.05, wingStyle: 'sentinel_wings', hasVisionRing: true, nightMode: true }
        },
        alt_silhouette: {
            label: 'Arcane Prong Sentinel',
            values: { colorway: 'arcane_magenta', accentColor: '#FF66C4', radius: 1.2, wingStyle: 'arcane_prongs', hasVisionRing: true, nightMode: false }
        }
    },
    relatedAssets: ['stealth_ward_totem', 'farsight_blue_ward', 'oracle_sweeper_drone', 'arcane_nexus_beacon'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
        makeGroup, makeMat, makeMesh, mountPivotAtLocal, makeStrutBetween,
        makeLatheProfile, makeRoundedBox, makeBeveledExtrude, makeFaceted, bakeConvexEdgeHighlight,
        makeVfxAlphaGradient, makeVolumetricShellPair, makeShockwaveRingGeo,
        makeCanvasDecal, mountSurfaceDecal,
        registerMaterialEffect, registerStyleUpdater, markNamedPart,
        addSocket, addCollider, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['crimson_rose', 'arcane_magenta', 'royal_amethyst'], 'crimson_rose');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const radius = clamp(options.radius, 0.75, 1.35, 1.0);
    const wingStyle = pick(options.wingStyle, ['sentinel_wings', 'arcane_prongs', 'royal_crown'], 'sentinel_wings');
    const hasVisionRing = options.hasVisionRing !== undefined ? Boolean(options.hasVisionRing) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, radius, wingStyle, hasVisionRing, nightMode });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags
    });

    const PALETTES = {
        crimson_rose: {
            stone: '#363A46',
            backing: '#141822',
            brass: '#D4A24C',
            iron: '#3E4552',
            glow: '#FF3B7F',
            iris: '#4A0826',
            ramp: ['#FFFFFF', '#FFB3D9', '#FF2A85', '#4D072B']
        },
        arcane_magenta: {
            stone: '#2E3244',
            backing: '#131624',
            brass: '#CFA968',
            iron: '#3A3E54',
            glow: '#FF4FD8',
            iris: '#3D0A47',
            ramp: ['#FFFFFF', '#FFBEF4', '#E622B8', '#3B0847']
        },
        royal_amethyst: {
            stone: '#38334A',
            backing: '#161424',
            brass: '#E0B65C',
            iron: '#453F58',
            glow: '#D44CFF',
            iris: '#2B094D',
            ramp: ['#FFFFFF', '#E6B8FF', '#B533FF', '#2C074D']
        }
    };
    const pal = PALETTES[colorway] || PALETTES.crimson_rose;
    const glowHex = resolveHex(accentColor, pal.glow);

    const S = radius;
    const L = strictLayout({
        S,
        rOuterRing: 0.94 * S,
        rInnerRing: 0.56 * S,
        rPlinthBot: 0.36 * S,
        rPlinthTop: 0.25 * S,
        plinthH: 0.24 * S,
        shaftBotY: 0.22 * S,
        shaftTopY: 0.86 * S,
        rShaftBot: 0.145 * S,
        rShaftTop: 0.105 * S,
        cradleY: 0.84 * S,
        rCradle: 0.23 * S,
        eyeY: 1.24 * S,
        rEye: 0.195 * S,
        ringInnerY: 0.28 * S,
        gimbalY: 1.24 * S,
        rGimbal: 0.31 * S,
        topCapY: 1.62 * S
    });

    const texRune = makeVfxAlphaGradient('rune_ring', { size: 128, steps: 4, colorRamp: pal.ramp });
    const texGlyph = makeVfxAlphaGradient('arcane_glyph_band', { size: 128, wrap: 'repeat', steps: 4, colorRamp: pal.ramp });

    const matBacking = makeMat('mat_ward_backing', 'stone_mineral', {
        color: pal.backing, roughness: 0.90, metalness: 0.04, weathering: 'subtle'
    });
    const matStone = makeMat('mat_ward_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.86, metalness: 0.04, microTexture: true, microKind: 'stone', weathering: 'subtle'
    });
    const matBrass = makeMat('mat_ward_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88, weathering: 'subtle'
    });
    const matIron = makeMat('mat_ward_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.36, metalness: 0.52, hdrMetalness: 0.82, weathering: 'subtle'
    });
    const matIrisDark = makeMat('mat_ward_iris_dark', 'glass_clear', {
        color: pal.iris, roughness: 0.12, metalness: 0.25
    });
    const matCoreSolid = makeMat('mat_ward_core_solid', 'emissive_core', {
        color: '#FFF2F8', roughness: 0.10, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.85 : 0.95,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.95,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.85, nightUseAccent: true
    });
    const matHaloBlend = makeMat('mat_ward_halo_blend', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.0, transparent: true, opacity: 0.34,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.65,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.65,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });
    const matRuneMask = makeMat('mat_ward_rune_mask', 'emissive_core', {
        color: '#FFFFFF', map: texRune, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.22, metalness: 0.0,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.78,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.78,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matGlyphMask = makeMat('mat_ward_glyph_mask', 'emissive_core', {
        color: '#FFFFFF', map: texGlyph, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.22, metalness: 0.0,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.72,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.72,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.50, nightUseAccent: true
    });

    const decalEyeMat = makeCanvasDecal('mat_ward_eye_decal', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rad = w * 0.44;
        ctx.fillStyle = '#1B1626';
        ctx.beginPath();
        ctx.arc(cx, cy, rad, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = pal.brass;
        ctx.lineWidth = w * 0.045;
        ctx.beginPath();
        ctx.arc(cx, cy, rad * 0.9, 0, Math.PI * 2);
        ctx.stroke();

        ctx.fillStyle = glowHex;
        ctx.beginPath();
        ctx.moveTo(cx - rad * 0.68, cy);
        ctx.quadraticCurveTo(cx, cy - rad * 0.54, cx + rad * 0.68, cy);
        ctx.quadraticCurveTo(cx, cy + rad * 0.54, cx - rad * 0.68, cy);
        ctx.closePath();
        ctx.fill();

        ctx.fillStyle = '#FFFFFF';
        ctx.beginPath();
        ctx.arc(cx, cy, rad * 0.26, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = '#2B071C';
        ctx.beginPath();
        ctx.ellipse(cx, cy, rad * 0.09, rad * 0.23, 0, 0, Math.PI * 2);
        ctx.fill();
    }, {
        size: 256, clipCircle: true, roughness: 0.32, metalness: 0.15,
        emissive: glowHex, emissiveIntensity: nightMode ? 0.95 : 0.40,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.40,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.95, nightUseAccent: true
    });

    registerMaterialEffect(matGlyphMask, {
        scrollUV: [0.32, 0],
        pulseHz: roleProfile.materialEffects.pulseHz || 1.4,
        pulseAmpRange: roleProfile.materialEffects.pulseAmpRange || [0.75, 1.30]
    });
    registerMaterialEffect(matRuneMask, {
        pulseHz: 1.1,
        pulseAmpRange: [0.80, 1.25]
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.crimson_rose;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_ward_stone) matByName.mat_ward_stone.color.set(p.stone);
        if (matByName.mat_ward_backing) matByName.mat_ward_backing.color.set(p.backing);
        if (matByName.mat_ward_brass) matByName.mat_ward_brass.color.set(p.brass);
        if (matByName.mat_ward_iron) matByName.mat_ward_iron.color.set(p.iron);
        if (matByName.mat_ward_iris_dark) matByName.mat_ward_iris_dark.color.set(p.iris);
        for (const [mName, dInt, nInt] of [
            ['mat_ward_core_solid', 0.95, 1.85],
            ['mat_ward_halo_blend', 0.65, 1.35],
            ['mat_ward_rune_mask', 0.78, 1.55],
            ['mat_ward_glyph_mask', 0.72, 1.50],
            ['mat_ward_eye_decal', 0.40, 0.95]
        ]) {
            if (matByName[mName]) {
                setDayEmissive(matByName[mName], g, dInt);
                setNightEmissive(matByName[mName], g, nInt);
            }
        }
    });

    const pedestalGroup = makeGroup('ward_pedestal_group');
    animGroup.add(pedestalGroup);

    // 1. Daylight-Contrast Dark Ground Backing Disc (prevents washout on snow/sand)
    const rBacking = hasVisionRing ? L.rOuterRing * 1.03 : L.rPlinthBot * 1.22;
    const backingGeo = makeLatheProfile([
        [0, 0],
        [rBacking, 0],
        [rBacking, 0.014 * S],
        [rBacking * 0.94, 0.018 * S],
        [0, 0.018 * S]
    ], 28);
    const backingMesh = markNamedPart(makeMesh('ward_daylight_backing', backingGeo, matBacking));
    pedestalGroup.add(backingMesh);
    backingGeo.dispose();

    // 2. Stepped Sculpted Stone Pedestal + Brass Collar
    const plinthGeo = makeLatheProfile([
        [0, 0.010 * S],
        [L.rPlinthBot, 0.010 * S],
        [L.rPlinthBot, 0.075 * S],
        [L.rPlinthBot * 0.88, 0.105 * S],
        [L.rPlinthBot * 0.84, 0.165 * S],
        [L.rPlinthTop, 0.205 * S],
        [L.rPlinthTop * 0.86, L.plinthH],
        [0, L.plinthH]
    ], 8);
    const plinthMesh = markNamedPart(makeMesh('ward_stone_plinth', bakeConvexEdgeHighlight(makeFaceted(plinthGeo)), matStone));
    pedestalGroup.add(plinthMesh);
    plinthGeo.dispose();

    // 4 Diagonal Buttress Feet around Plinth
    const buttressGeo = makeRoundedBox(0.11 * S, 0.20 * S, 0.16 * S, 0.022 * S, { segments: 2, smoothness: 2.3, taper: 0.72 });
    for (let i = 0; i < 4; i++) {
        const ang = (i * Math.PI * 0.5) + Math.PI * 0.25;
        const foot = makeMesh(`ward_plinth_buttress_${i + 1}`, buttressGeo, matIron);
        foot.position.set(Math.sin(ang) * L.rPlinthBot * 0.82, 0.105 * S, Math.cos(ang) * L.rPlinthBot * 0.82);
        foot.rotation.y = ang;
        pedestalGroup.add(foot);
    }
    buttressGeo.dispose();

    // Front (+Z) & Back (-Z) Medallion Shields with True-Sight Eye Decals
    const medGeo = makeLatheProfile([
        [0, -0.024 * S],
        [0.105 * S, -0.024 * S],
        [0.112 * S, 0.0],
        [0.098 * S, 0.024 * S],
        [0, 0.024 * S]
    ], 20);
    medGeo.rotateX(Math.PI * 0.5);
    const medFront = markNamedPart(makeMesh('ward_medallion_front', medGeo, matBrass));
    medFront.position.set(0, 0.135 * S, L.rPlinthBot * 0.78);
    pedestalGroup.add(medFront);
    mountSurfaceDecal('ward_eye_emblem_front', medFront, decalEyeMat, [0.165 * S, 0.165 * S], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, conformToSurface: 'auto', parent: pedestalGroup
    });

    const medBack = markNamedPart(makeMesh('ward_medallion_back', medGeo, matBrass));
    medBack.position.set(0, 0.135 * S, -L.rPlinthBot * 0.78);
    pedestalGroup.add(medBack);
    mountSurfaceDecal('ward_eye_emblem_back', medBack, decalEyeMat, [0.165 * S, 0.165 * S], {
        face: '-z', shape: 'circle', surfaceOffset: 0.0045 * S, conformToSurface: 'auto', parent: pedestalGroup
    });
    medGeo.dispose();

    // 3. Tapered Totem Pillar Shaft + Ribbed Brass Collars
    const shaftGeo = makeLatheProfile([
        [0, L.shaftBotY - 0.02 * S],
        [L.rShaftBot * 1.16, L.shaftBotY - 0.02 * S],
        [L.rShaftBot * 1.18, L.shaftBotY + 0.06 * S],
        [L.rShaftBot * 0.92, L.shaftBotY + 0.11 * S],
        [L.rShaftTop * 0.95, L.shaftTopY - 0.12 * S],
        [L.rShaftTop * 1.24, L.shaftTopY - 0.04 * S],
        [L.rShaftTop * 1.12, L.shaftTopY + 0.02 * S],
        [0, L.shaftTopY + 0.02 * S]
    ], 12);
    const shaftMesh = markNamedPart(makeMesh('ward_pillar_shaft', shaftGeo, matStone));
    pedestalGroup.add(shaftMesh);
    shaftGeo.dispose();

    const collarGeo = makeLatheProfile([
        [0, -0.028 * S],
        [L.rShaftBot * 1.28, -0.028 * S],
        [L.rShaftBot * 1.35, 0],
        [L.rShaftBot * 1.28, 0.028 * S],
        [0, 0.028 * S]
    ], 16);
    const lowCollar = makeMesh('ward_brass_collar_low', collarGeo, matBrass);
    lowCollar.position.set(0, L.shaftBotY + 0.045 * S, 0);
    pedestalGroup.add(lowCollar);

    const midCollar = makeMesh('ward_brass_collar_mid', collarGeo, matBrass);
    midCollar.position.set(0, 0.54 * S, 0);
    midCollar.scale.set(0.84, 0.85, 0.84);
    pedestalGroup.add(midCollar);
    collarGeo.dispose();

    // 4 Vertical Spine Ribs + Chunky Rivets on Shaft
    const rivetGeo = new THREE.SphereGeometry(0.020 * S, 8, 6);
    for (let i = 0; i < 4; i++) {
        const ang = i * Math.PI * 0.5;
        const pA = [Math.sin(ang) * L.rShaftBot * 0.94, L.shaftBotY + 0.05 * S, Math.cos(ang) * L.rShaftBot * 0.94];
        const pB = [Math.sin(ang) * L.rShaftTop * 1.06, L.shaftTopY - 0.02 * S, Math.cos(ang) * L.rShaftTop * 1.06];
        makeStrutBetween(`ward_shaft_rib_${i + 1}`, pA, pB, [0.022 * S, 0.018 * S], matBrass, {
            embed: 0.015 * S, radialSeg: 8, parent: pedestalGroup
        });
        const riv = makeMesh(`ward_collar_rivet_${i + 1}`, rivetGeo, matBrass);
        riv.position.set(Math.sin(ang + Math.PI * 0.25) * L.rShaftBot * 1.32, L.shaftBotY + 0.045 * S, Math.cos(ang + Math.PI * 0.25) * L.rShaftBot * 1.32);
        pedestalGroup.add(riv);
    }
    rivetGeo.dispose();

    // 4. Ornate Chalice Cradle Cup holding the Floating Crystal Eye
    const cradleGeo = makeLatheProfile([
        [0, -0.03 * S],
        [L.rShaftTop * 1.15, -0.03 * S],
        [L.rCradle * 0.78, 0.04 * S],
        [L.rCradle * 1.05, 0.12 * S],
        [L.rCradle * 0.98, 0.155 * S],
        [L.rCradle * 0.72, 0.135 * S],
        [L.rCradle * 0.52, 0.075 * S],
        [0, 0.065 * S]
    ], 16);
    const cradleMesh = markNamedPart(makeMesh('ward_cradle_chalice', cradleGeo, matBrass));
    cradleMesh.position.set(0, L.cradleY, 0);
    pedestalGroup.add(cradleMesh);
    cradleGeo.dispose();

    // Recessed Glowing Pink Gem Seat inside Cradle
    const seatGemGeo = makeFaceted(new THREE.OctahedronGeometry(0.085 * S, 0));
    const seatGem = makeMesh('ward_cradle_gem_seat', seatGemGeo, matCoreSolid);
    seatGem.position.set(0, L.cradleY + 0.10 * S, 0);
    seatGem.scale.set(1.15, 0.55, 1.15);
    pedestalGroup.add(seatGem);
    seatGemGeo.dispose();

    // 5. Structural Silhouette Knob: Wing / Prong / Crown Framing
    if (wingStyle === 'sentinel_wings') {
        const wingPts = [
            [0.0, 0.0],
            [0.14 * S, 0.04 * S],
            [0.34 * S, 0.22 * S],
            [0.44 * S, 0.44 * S],
            [0.34 * S, 0.54 * S],
            [0.24 * S, 0.40 * S],
            [0.18 * S, 0.46 * S],
            [0.12 * S, 0.28 * S],
            [0.04 * S, 0.16 * S]
        ];
        const wingGeo = makeBeveledExtrude(wingPts, 0.046 * S, 0.012 * S, {
            axis: 'z', bevelSegments: 2, smoothBevel: true, bevelHighlight: 0.12
        });
        const featherPts = [
            [0.08 * S, 0.12 * S],
            [0.28 * S, 0.28 * S],
            [0.35 * S, 0.46 * S],
            [0.26 * S, 0.44 * S],
            [0.12 * S, 0.24 * S]
        ];
        const featherGeo = makeBeveledExtrude(featherPts, 0.028 * S, 0.008 * S, {
            axis: 'z', bevelSegments: 2, smoothBevel: true
        });
        for (const [idx, sgn] of [1, -1].entries()) {
            const sideTag = sgn > 0 ? 'l' : 'r';
            const wingHolder = makeGroup(`ward_wing_${sideTag}_holder`);
            wingHolder.position.set(sgn * L.rCradle * 0.84, L.cradleY + 0.06 * S, 0);
            wingHolder.rotation.set(0, sgn > 0 ? -0.18 : Math.PI + 0.18, 0);
            const wMesh = markNamedPart(makeMesh(`ward_sentinel_wing_${sideTag}`, wingGeo, matBrass));
            wingHolder.add(wMesh);
            const fMesh = makeMesh(`ward_wing_inlay_${idx + 1}`, featherGeo, matIron);
            fMesh.position.set(0, 0, 0.018 * S);
            wingHolder.add(fMesh);
            pedestalGroup.add(wingHolder);
        }
        wingGeo.dispose();
        featherGeo.dispose();
    } else if (wingStyle === 'arcane_prongs') {
        const prongPts = [
            [0.0, 0.0],
            [0.075 * S, 0.02 * S],
            [0.16 * S, 0.24 * S],
            [0.11 * S, 0.56 * S],
            [0.03 * S, 0.64 * S],
            [0.06 * S, 0.34 * S],
            [0.0, 0.12 * S]
        ];
        const prongGeo = makeBeveledExtrude(prongPts, 0.042 * S, 0.010 * S, {
            axis: 'z', bevelSegments: 2, smoothBevel: true
        });
        for (let i = 0; i < 4; i++) {
            const ang = (i * Math.PI * 0.5) + Math.PI * 0.25;
            const holder = makeGroup(`ward_prong_holder_${i + 1}`);
            holder.position.set(Math.sin(ang) * L.rCradle * 0.86, L.cradleY + 0.06 * S, Math.cos(ang) * L.rCradle * 0.86);
            holder.rotation.y = ang - Math.PI * 0.5;
            const pMesh = markNamedPart(makeMesh(`ward_arcane_prong_${i + 1}`, prongGeo, i % 2 === 0 ? matBrass : matIron));
            holder.add(pMesh);
            pedestalGroup.add(holder);
        }
        prongGeo.dispose();
    } else {
        const archPts = [
            [0.0, 0.0],
            [0.08 * S, 0.03 * S],
            [0.24 * S, 0.24 * S],
            [0.22 * S, 0.52 * S],
            [0.06 * S, 0.72 * S],
            [-0.01 * S, 0.66 * S],
            [0.13 * S, 0.46 * S],
            [0.14 * S, 0.24 * S],
            [0.01 * S, 0.10 * S]
        ];
        const archGeo = makeBeveledExtrude(archPts, 0.048 * S, 0.012 * S, {
            axis: 'z', bevelSegments: 2, smoothBevel: true
        });
        for (let i = 0; i < 3; i++) {
            const ang = (i / 3) * Math.PI * 2;
            const holder = makeGroup(`ward_crown_arch_holder_${i + 1}`);
            holder.position.set(Math.sin(ang) * L.rCradle * 0.82, L.cradleY + 0.06 * S, Math.cos(ang) * L.rCradle * 0.82);
            holder.rotation.y = ang - Math.PI * 0.5;
            const aMesh = markNamedPart(makeMesh(`ward_crown_arch_${i + 1}`, archGeo, matBrass));
            holder.add(aMesh);
            pedestalGroup.add(holder);
        }
        archGeo.dispose();
        const finialGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.085 * S, 0)));
        const finial = markNamedPart(makeMesh('ward_crown_finial', finialGeo, matBrass));
        finial.position.set(0, L.cradleY + 0.80 * S, 0);
        finial.scale.set(0.85, 1.35, 0.85);
        pedestalGroup.add(finial);
        finialGeo.dispose();
    }

    // 6. Rotary True-Sight Aura Rings (Outer Ground Rune Ring + Inner Scan Arcs & Gimbal)
    const ringOuterPivot = markNamedPart(mountPivotAtLocal('ring_outer_pivot', animGroup, [0, 0.024 * S, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    const ringInnerPivot = markNamedPart(mountPivotAtLocal('ring_inner_pivot', animGroup, [0, L.gimbalY, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: -20, spinAxis: 'y', bobAmpMeters: 0.03, bobHz: 0.85 }
    }));

    // Floating Brass Astrolabe Gimbal Ring orbiting the Crystal Eye
    const gimbalGeo = new THREE.TorusGeometry(L.rGimbal, 0.018 * S, 10, 32);
    const gimbalMesh = markNamedPart(makeMesh('ward_astrolabe_gimbal', gimbalGeo, matBrass));
    gimbalMesh.rotation.set(0.32, 0, 0.22);
    gimbalMesh.userData.allowFloat = true;
    ringInnerPivot.add(gimbalMesh);
    gimbalGeo.dispose();

    const beadGeo = new THREE.OctahedronGeometry(0.032 * S, 0);
    for (let i = 0; i < 4; i++) {
        const ang = i * Math.PI * 0.5;
        const bead = makeMesh(`ward_gimbal_bead_${i + 1}`, beadGeo, matCoreSolid, false);
        bead.position.set(Math.cos(ang) * L.rGimbal, 0, Math.sin(ang) * L.rGimbal);
        bead.userData.allowFloat = true;
        ringInnerPivot.add(bead);
    }
    beadGeo.dispose();

    if (hasVisionRing) {
        const outerDiscGeo = new THREE.RingGeometry(L.rInnerRing * 0.72, L.rOuterRing, 32);
        outerDiscGeo.rotateX(-Math.PI * 0.5);
        const outerDisc = markNamedPart(makeMesh('ward_ground_rune_disc', outerDiscGeo, matRuneMask, false));
        outerDisc.userData.allowFloat = true;
        ringOuterPivot.add(outerDisc);
        outerDiscGeo.dispose();

        for (let a = 0; a < 3; a++) {
            const arcGeo = makeShockwaveRingGeo(L.rInnerRing * 0.88, L.rInnerRing * 1.12, 0.11 * S, {
                arcDeg: 98, startDeg: a * 120, waveCount: 3, radialSeg: 16, ringSeg: 4
            });
            const arcMesh = makeMesh(`ward_scan_arc_${a + 1}`, arcGeo, matGlyphMask, false);
            arcMesh.position.set(0, 0.14 * S, 0);
            arcMesh.userData.allowFloat = true;
            ringOuterPivot.add(arcMesh);
            arcGeo.dispose();
        }

        const shardGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.085 * S, 0)));
        for (let i = 0; i < 6; i++) {
            const ang = (i / 6) * Math.PI * 2 + 0.25;
            const shard = makeMesh(`ward_rune_shard_${i + 1}`, shardGeo, matStone);
            shard.position.set(Math.cos(ang) * L.rOuterRing * 0.86, (0.20 + (i % 2) * 0.14) * S, Math.sin(ang) * L.rOuterRing * 0.86);
            shard.rotation.set(0.24, ang, 0.16);
            shard.scale.set(0.85, 1.35, 0.85);
            shard.userData.allowFloat = true;
            ringOuterPivot.add(shard);
        }
        shardGeo.dispose();
    }

    // 7. Bobbing Float Pivot + Standard Energy Core Pivot (Iconic Pink Crystal Eye)
    const floatPivot = markNamedPart(mountPivotAtLocal('float_pivot', animGroup, [0, L.eyeY, 0], {
        role: 'vfx_bobber', kind: 'prismatic_slide', axes: ['y'], limitsMeters: { y: [-0.06 * S, 0.06 * S] },
        idleMotion: { spinRpm: 0, spinAxis: 'y', bobAmpMeters: 0.05, bobHz: 0.9 }
    }));

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', floatPivot, [0, 0, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 24, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    // Faceted Diamond-Eye Crystal + Single Volumetric Outer Pink Halo
    const crystalGeo = makeFaceted(new THREE.OctahedronGeometry(L.rEye, 1));
    crystalGeo.scale(0.86, 1.24, 0.72);
    const eyeShell = makeVolumetricShellPair('ward_pink_eye_crystal', crystalGeo, matCoreSolid, matHaloBlend, { coreScale: 0.74 });
    eyeShell.coreMesh.userData.allowFloat = true;
    eyeShell.haloMesh.userData.allowFloat = true;
    corePivot.add(eyeShell.group);
    crystalGeo.dispose();

    // Sculpted Vertical True-Sight Pupil Slit on Front & Back of Crystal
    const slitGeo = makeRoundedBox(0.036 * S, 0.19 * S, 0.24 * S, 0.012 * S, { segments: 2, smoothness: 2.2 });
    const slitMesh = markNamedPart(makeMesh('ward_eye_pupil_slit', slitGeo, matIrisDark));
    slitMesh.userData.allowFloat = true;
    corePivot.add(slitMesh);
    slitGeo.dispose();

    // Crown & Nadir Brass Caps framing the Floating Crystal
    const capGeo = makeLatheProfile([
        [0, 0],
        [0.068 * S, 0],
        [0.042 * S, 0.045 * S],
        [0, 0.075 * S]
    ], 8);
    const topCap = makeMesh('ward_eye_cap_top', capGeo, matBrass);
    topCap.position.set(0, L.rEye * 1.18, 0);
    topCap.userData.allowFloat = true;
    corePivot.add(topCap);

    const botCap = makeMesh('ward_eye_cap_bot', capGeo, matBrass);
    botCap.position.set(0, -L.rEye * 1.18, 0);
    botCap.rotation.x = Math.PI;
    botCap.userData.allowFloat = true;
    corePivot.add(botCap);
    capGeo.dispose();

    // Sockets & Colliders
    addSocket('vfx_origin', animGroup, [0, L.eyeY, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addSocket('top_stack', animGroup, [0, L.topCapY, 0], [0, 0, 0], { accepts: ['vfx_status', 'prop_small'] });

    addAutoCollider(pedestalGroup, { name: 'col_ward_pedestal', type: 'box', parentNode: animGroup, layer: 'prop' });
    addCollider({
        name: 'col_ward_eye_core',
        type: 'sphere',
        parentNode: floatPivot,
        center: [0, 0, 0],
        radius: L.rEye * 1.45,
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