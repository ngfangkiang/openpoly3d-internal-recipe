// Asset: true_sight_ward | Pack: world_signifier_pack | OpenPoly3D V1.0 Recipe
// True Sight Ward: vinyl-chibi arcane sentinel totem with hovering All-Seeing Eye,
// counter-rotating astrolabe & rune rings, daylight backing seal, and glTF-safe MASK VFX.

export const meta = {
    id: 'true_sight_ward',
    name: 'True Sight Ward',
    pack: 'world_signifier_pack',
    archetype: 'vfx_signifier',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.05, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['ground_vfx', 'rotary_rune', 'vision_beacon', 'night_beacon'],
    sceneTags: ['ward', 'true_sight', 'vision', 'eye', 'beacon', 'rune', 'magic', 'arcane', 'fantasy'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 28, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'sentry_azure', options: ['sentry_azure', 'oracle_gold', 'crimson_control'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        radius: { type: 'number', group: 'proportion', default: 1.0, min: 0.75, max: 1.35, step: 0.15 },
        pillarCount: { type: 'number', group: 'structure', default: 4, min: 3, max: 6, step: 1 },
        hasScanAura: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Sentry Azure Ward', values: { colorway: 'sentry_azure', accentColor: '', radius: 1.0, pillarCount: 4, hasScanAura: true, nightMode: false } },
        compact_min: { label: 'Compact Scout Ward', values: { colorway: 'oracle_gold', accentColor: '', radius: 0.75, pillarCount: 3, hasScanAura: false, nightMode: false } },
        grand_max: { label: 'Grand Crimson Control Ward', values: { colorway: 'crimson_control', accentColor: '', radius: 1.35, pillarCount: 6, hasScanAura: true, nightMode: false } },
        night_or_state: { label: 'Night True Sight Pulse', values: { colorway: 'sentry_azure', accentColor: '#00E5FF', radius: 1.05, pillarCount: 4, hasScanAura: true, nightMode: true } },
        alt_silhouette: { label: 'Oracle Gold Beacon', values: { colorway: 'oracle_gold', accentColor: '#FF9E2C', radius: 1.20, pillarCount: 5, hasScanAura: false, nightMode: false } }
    },
    relatedAssets: ['observer_vision_ward', 'arcane_teleport_beacon', 'stealth_detection_pylon', 'healing_fountain_totem'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        inferPropVfxRoleProfile, makeMat, makeMesh, mountPivotAtLocal,
        makeLatheProfile, makeBeveledExtrude, makeTaperedTube, makeStrutBetween,
        makeFaceted, bakeConvexEdgeHighlight,
        makeVfxAlphaGradient, makeVolumetricShellPair, makeShockwaveRingGeo, makeErodedVortexGeo,
        makeCanvasDecal, mountSurfaceDecal,
        registerMaterialEffect, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['sentry_azure', 'oracle_gold', 'crimson_control'], 'sentry_azure');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const radius = clamp(options.radius, 0.75, 1.35, 1.0);
    const pillarCount = clampInt(options.pillarCount, 3, 6, 4);
    const hasScanAura = options.hasScanAura !== undefined ? Boolean(options.hasScanAura) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, radius, pillarCount, hasScanAura, nightMode });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags
    });

    const PALETTES = {
        sentry_azure: {
            ramp: ['#FFFFFF', '#99F6FF', '#0088FF', '#12184A'],
            glow: '#00E5FF',
            stone: '#485264',
            backing: '#181E28',
            brass: '#D4A24C',
            iron: '#343B46',
            iris: '#0B2447'
        },
        oracle_gold: {
            ramp: ['#FFFFFF', '#FFF2A6', '#F2A93B', '#5C3808'],
            glow: '#FF9E2C',
            stone: '#5B5347',
            backing: '#1E1B18',
            brass: '#E2B45A',
            iron: '#3B3632',
            iris: '#3D2206'
        },
        crimson_control: {
            ramp: ['#FFF0F4', '#FF7AA2', '#E0245E', '#3A081A'],
            glow: '#FF3B6B',
            stone: '#453A44',
            backing: '#1B161E',
            brass: '#C99648',
            iron: '#2E2A33',
            iris: '#3A091B'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.sentry_azure;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S: radius,
        rRingOuter: radius * 0.96,
        rRingInner: radius * 0.56,
        rBacking: radius * 1.02,
        backingH: 0.016,
        rPedestal: radius * 0.24,
        pedestalH: radius * 0.78,
        coreY: radius * 1.18,
        rEye: radius * 0.20,
        rAstrolabe: radius * 0.38,
        vortexH: radius * 1.12,
        rShard: radius * 0.088,
        pillarCount,
        hasScanAura
    });

    const texRune = makeVfxAlphaGradient('rune_ring', { size: 128, steps: 4, colorRamp: pal.ramp });
    const texGlyph = makeVfxAlphaGradient('arcane_glyph_band', { size: 128, wrap: 'repeat', steps: 4, colorRamp: pal.ramp });
    const texFlame = makeVfxAlphaGradient('stylized_flame', { size: 128, wrap: 'repeat', steps: 4, colorRamp: pal.ramp });

    const matBacking = makeMat('mat_ward_backing', 'stone_mineral', {
        color: pal.backing, roughness: 0.90, metalness: 0.04, microKind: 'stone'
    });
    const matStone = makeMat('mat_ward_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.84, metalness: 0.06, microKind: 'stone', weathering: 'subtle'
    });
    const matBrass = makeMat('mat_ward_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.86, weathering: 'subtle'
    });
    const matIron = makeMat('mat_ward_iron', 'secondary_trim', {
        color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.82
    });
    const matPupil = makeMat('mat_ward_pupil', 'glass_clear', {
        color: pal.iris, roughness: 0.10, metalness: 0.16, surfaceFinish: 'glossy'
    });
    const matRuneMask = makeMat('mat_ward_rune_mask', 'emissive_core', {
        color: '#FFFFFF', map: texRune, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.20, metalness: 0.0,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.85,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.85, nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });
    const matGlyphMask = makeMat('mat_ward_glyph_mask', 'emissive_core', {
        color: '#FFFFFF', map: texGlyph, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.20, metalness: 0.0,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.75,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.75, nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matVortexMask = makeMat('mat_ward_vortex_mask', 'emissive_core', {
        color: '#FFFFFF', map: texFlame, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.22, metalness: 0.0,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.65,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.65, nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });
    const matCoreSolid = makeMat('mat_ward_core_solid', 'emissive_core', {
        color: '#FFFFFF', roughness: 0.10, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.85 : 1.00,
        dayEmissive: glowHex, dayEmissiveIntensity: 1.00, nightEmissive: glowHex, nightEmissiveIntensity: 1.85, nightUseAccent: true
    });
    const matHaloBlend = makeMat('mat_ward_halo_blend', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.0, transparent: true, opacity: 0.34,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.65,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.65, nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });

    const matSealDecal = makeCanvasDecal('mat_ward_seal_decal', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const r = w * 0.44;
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = pal.brass;
        ctx.lineWidth = 6;
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.stroke();
        ctx.strokeStyle = glowHex;
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.78, 0, Math.PI * 2);
        ctx.stroke();
        for (let i = 0; i < 8; i++) {
            const a = (i / 8) * Math.PI * 2;
            const len = i % 2 === 0 ? r * 0.22 : r * 0.13;
            ctx.beginPath();
            ctx.moveTo(cx + Math.cos(a) * (r * 0.78 - len), cy + Math.sin(a) * (r * 0.78 - len));
            ctx.lineTo(cx + Math.cos(a) * (r * 0.96), cy + Math.sin(a) * (r * 0.96));
            ctx.stroke();
        }
        ctx.lineWidth = 5;
        ctx.beginPath();
        ctx.moveTo(cx - r * 0.38, cy);
        ctx.quadraticCurveTo(cx, cy - r * 0.26, cx + r * 0.38, cy);
        ctx.quadraticCurveTo(cx, cy + r * 0.26, cx - r * 0.38, cy);
        ctx.stroke();
        ctx.fillStyle = glowHex;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.11, 0, Math.PI * 2);
        ctx.fill();
    }, {
        size: 256, clipCircle: true, alphaTest: 0.25, roughness: 0.35, metalness: 0.15,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.15 : 0.45,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.45, nightEmissive: glowHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
    });

    registerMaterialEffect(matGlyphMask, {
        scrollUV: roleProfile.materialEffects.scrollUV || [0.32, 0],
        pulseHz: roleProfile.materialEffects.pulseHz || 1.4,
        pulseAmpRange: roleProfile.materialEffects.pulseAmpRange || [0.75, 1.30]
    });
    registerMaterialEffect(matVortexMask, {
        scrollUV: [0, -1.1], pulseHz: 1.7, pulseAmpRange: [0.70, 1.32]
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.sentry_azure;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_ward_backing) matByName.mat_ward_backing.color.set(p.backing);
        if (matByName.mat_ward_stone) matByName.mat_ward_stone.color.set(p.stone);
        if (matByName.mat_ward_brass) matByName.mat_ward_brass.color.set(p.brass);
        if (matByName.mat_ward_iron) matByName.mat_ward_iron.color.set(p.iron);
        if (matByName.mat_ward_pupil) matByName.mat_ward_pupil.color.set(p.iris);
        for (const [mName, dInt, nInt] of [
            ['mat_ward_rune_mask', 0.85, 1.65],
            ['mat_ward_glyph_mask', 0.75, 1.55],
            ['mat_ward_vortex_mask', 0.65, 1.45],
            ['mat_ward_core_solid', 1.00, 1.85],
            ['mat_ward_halo_blend', 0.65, 1.35],
            ['mat_ward_seal_decal', 0.45, 1.15]
        ]) {
            if (matByName[mName]) {
                setDayEmissive(matByName[mName], g, dInt);
                setNightEmissive(matByName[mName], g, nInt);
            }
        }
    });

    // 1. Daylight dark-backing ground disc + concentric True Sight compass decal
    const backingGeo = makeLatheProfile([
        [0, 0], [L.rBacking, 0], [L.rBacking, L.backingH * 0.62],
        [L.rBacking * 0.94, L.backingH], [0, L.backingH]
    ], 28);
    const backingMesh = markNamedPart(makeMesh('vfx_daylight_backing', backingGeo, matBacking));
    animGroup.add(backingMesh);
    backingGeo.dispose();

    const sealDiam = L.rBacking * 0.94 * 2 * 0.88;
    mountSurfaceDecal('ward_ground_compass_decal', backingMesh, matSealDecal, [sealDiam, sealDiam], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045, parent: animGroup
    });

    // 2. Sculpted stone & brass ward totem pedestal + 3 upward cradle claws
    const pedGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.backingH * 0.5],
        [L.rPedestal * 1.18, L.backingH * 0.5],
        [L.rPedestal * 1.12, L.pedestalH * 0.14],
        [L.rPedestal * 0.76, L.pedestalH * 0.24],
        [L.rPedestal * 0.58, L.pedestalH * 0.58],
        [L.rPedestal * 0.72, L.pedestalH * 0.82],
        [L.rPedestal * 0.92, L.pedestalH * 0.94],
        [L.rPedestal * 0.68, L.pedestalH],
        [0, L.pedestalH * 0.96]
    ], 12));
    const pedestalMesh = markNamedPart(makeMesh('ward_totem_pedestal', pedGeo, matStone));
    animGroup.add(pedestalMesh);
    pedGeo.dispose();

    const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.pedestalH * 0.76],
        [L.rPedestal * 0.84, L.pedestalH * 0.76],
        [L.rPedestal * 0.98, L.pedestalH * 0.86],
        [L.rPedestal * 0.96, L.pedestalH * 0.94],
        [L.rPedestal * 0.74, L.pedestalH * 0.97],
        [0, L.pedestalH * 0.97]
    ], 16));
    const collarMesh = markNamedPart(makeMesh('ward_brass_collar', collarGeo, matBrass));
    animGroup.add(collarMesh);
    collarGeo.dispose();

    const rivetGeo = new THREE.SphereGeometry(0.022 * L.S, 8, 6);
    for (let c = 0; c < 3; c++) {
        const ang = (c / 3) * Math.PI * 2 + Math.PI / 6;
        const ca = Math.cos(ang);
        const sa = Math.sin(ang);
        const clawPts = [
            [ca * L.rPedestal * 0.64, L.pedestalH * 0.84, sa * L.rPedestal * 0.64],
            [ca * L.rPedestal * 1.28, L.pedestalH * 1.04, sa * L.rPedestal * 1.28],
            [ca * L.rPedestal * 1.46, L.coreY - L.rEye * 0.65, sa * L.rPedestal * 1.46],
            [ca * L.rPedestal * 1.16, L.coreY + L.rEye * 0.12, sa * L.rPedestal * 1.16]
        ];
        const clawGeo = bakeConvexEdgeHighlight(makeTaperedTube(
            clawPts, [0.044 * L.S, 0.036 * L.S, 0.028 * L.S, 0.014 * L.S],
            12, 6, { profile: 'd_trim', aspect: 1.25 }
        ));
        const clawMesh = makeMesh(`ward_cradle_claw_${c + 1}`, clawGeo, matIron);
        animGroup.add(clawMesh);
        clawGeo.dispose();

        const rivet = makeMesh(`ward_claw_rivet_${c + 1}`, rivetGeo, matBrass);
        rivet.position.set(ca * L.rPedestal * 0.95, L.pedestalH * 0.87, sa * L.rPedestal * 0.95);
        animGroup.add(rivet);
    }
    rivetGeo.dispose();

    // Asymmetric focal accent: hanging gilded sentinel tag on front-left claw
    const tagAngle = Math.PI / 6;
    const tagTop = [Math.cos(tagAngle) * L.rPedestal * 1.32, L.pedestalH * 1.02, Math.sin(tagAngle) * L.rPedestal * 1.32];
    const tagBot = [tagTop[0] + 0.02 * L.S, tagTop[1] - 0.14 * L.S, tagTop[2] + 0.02 * L.S];
    makeStrutBetween('ward_tag_chain', tagTop, tagBot, 0.009 * L.S, matBrass, { embed: 0.012, radialSeg: 6, parent: animGroup });
    const charmGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        [[0, -0.055 * L.S], [0.038 * L.S, 0], [0, 0.055 * L.S], [-0.038 * L.S, 0]],
        0.016 * L.S, 0.004 * L.S
    ));
    const charmMesh = markNamedPart(makeMesh('ward_sentinel_charm', charmGeo, matBrass));
    charmMesh.position.set(tagBot[0], tagBot[1] - 0.04 * L.S, tagBot[2]);
    charmMesh.rotation.set(0.08, tagAngle + 0.4, 0.05);
    animGroup.add(charmMesh);
    charmGeo.dispose();

    // 3. Outer counter-rotating ground rune ring + floating carved obelisk shards
    const ringOuterPivot = markNamedPart(mountPivotAtLocal('ring_outer_pivot', animGroup, [0, L.backingH + 0.012, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    const outerDiscGeo = new THREE.RingGeometry(L.rRingInner * 0.74, L.rRingOuter, 32);
    outerDiscGeo.rotateX(-Math.PI * 0.5);
    const outerDisc = makeMesh('vfx_ground_rune_disc', outerDiscGeo, matRuneMask, false);
    outerDisc.userData.allowFloat = true;
    ringOuterPivot.add(outerDisc);
    outerDiscGeo.dispose();

    const obeliskGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, -L.rShard * 1.8],
        [L.rShard * 0.85, -L.rShard * 0.3],
        [L.rShard * 0.72, L.rShard * 1.15],
        [0, L.rShard * 2.15]
    ], 6)));
    const obeliskBandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -L.rShard * 0.18],
        [L.rShard * 0.94, -L.rShard * 0.18],
        [L.rShard * 0.94, L.rShard * 0.18],
        [0, L.rShard * 0.18]
    ], 6));
    for (let i = 0; i < L.pillarCount; i++) {
        const ang = (i / L.pillarCount) * Math.PI * 2;
        const rOrbit = L.rRingOuter * 0.84;
        const yOrbit = (0.32 + (i % 2) * 0.18) * L.S;
        const tiltX = (rand() - 0.5) * 0.12;
        const tiltZ = (rand() - 0.5) * 0.12;

        const sh = makeMesh(`ward_rune_obelisk_${i + 1}`, obeliskGeo, matStone);
        sh.position.set(Math.cos(ang) * rOrbit, yOrbit, Math.sin(ang) * rOrbit);
        sh.rotation.set(0.16 + tiltX, -ang, tiltZ);
        sh.userData.allowFloat = true;
        ringOuterPivot.add(sh);

        const band = makeMesh(`ward_obelisk_collar_${i + 1}`, obeliskBandGeo, matBrass);
        band.position.copy(sh.position);
        band.rotation.copy(sh.rotation);
        band.userData.allowFloat = true;
        ringOuterPivot.add(band);
    }
    obeliskGeo.dispose();
    obeliskBandGeo.dispose();

    // 4. Inner counter-rotating astrolabe gimbal ring + optional True Sight scan aura
    const ringInnerPivot = markNamedPart(mountPivotAtLocal('ring_inner_pivot', animGroup, [0, L.coreY, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: -24, spinAxis: 'y', bobAmpMeters: 0.03, bobHz: 0.85 }
    }));

    const astroGeo = bakeConvexEdgeHighlight(new THREE.TorusGeometry(L.rAstrolabe, 0.022 * L.S, 8, 28));
    astroGeo.rotateX(Math.PI * 0.5);
    const astroMesh = markNamedPart(makeMesh('ward_astrolabe_ring', astroGeo, matBrass));
    astroMesh.userData.allowFloat = true;
    ringInnerPivot.add(astroMesh);
    astroGeo.dispose();

    const spikeGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.ConeGeometry(0.032 * L.S, 0.11 * L.S, 4)));
    for (let k = 0; k < 4; k++) {
        const ka = (k / 4) * Math.PI * 2;
        const spike = makeMesh(`ward_astrolabe_pointer_${k + 1}`, spikeGeo, matBrass);
        spike.position.set(Math.cos(ka) * (L.rAstrolabe + 0.05 * L.S), 0, Math.sin(ka) * (L.rAstrolabe + 0.05 * L.S));
        spike.rotation.set(0, -ka, -Math.PI * 0.5);
        spike.userData.allowFloat = true;
        ringInnerPivot.add(spike);
    }
    spikeGeo.dispose();

    if (L.hasScanAura) {
        for (let a = 0; a < 3; a++) {
            const arcGeo = makeShockwaveRingGeo(L.rRingInner * 0.82, L.rRingInner * 1.12, 0.13 * L.S, {
                arcDeg: 105, startDeg: a * 120, waveCount: 3
            });
            const arcM = makeMesh(`vfx_scan_arc_${a + 1}`, arcGeo, matGlyphMask, false);
            arcM.position.set(0, -L.coreY * 0.72, 0);
            arcM.userData.allowFloat = true;
            ringInnerPivot.add(arcM);
            arcGeo.dispose();
        }

        const vortexGeo = makeErodedVortexGeo(0.24 * L.S, 0.68 * L.S, L.vortexH, {
            radialSeg: 20, heightSeg: 8, twistTurns: 1.25
        });
        const vortexMesh = markNamedPart(makeMesh('vfx_true_sight_funnel', vortexGeo, matVortexMask, false));
        vortexMesh.position.set(0, -L.coreY + 0.12 * L.S, 0);
        vortexMesh.userData.allowFloat = true;
        ringInnerPivot.add(vortexMesh);
        vortexGeo.dispose();
    }

    // 5. Levitating All-Seeing True Sight Eye (float_pivot -> core_pivot)
    const floatPivot = markNamedPart(mountPivotAtLocal('float_pivot', animGroup, [0, L.coreY, 0], {
        role: 'vfx_bobber', kind: 'prismatic_slide', axes: ['y'], limitsMeters: { y: [-0.08, 0.08] },
        idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0.055, bobHz: 0.9 }
    }));

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', floatPivot, [0, 0, 0], {
        role: 'energy_core', order: 'YXZ', axes: ['y']
    }));

    // Sculpted double-sided almond eye bezel with hollow aperture
    const eyeOuter = [
        [-L.rEye * 1.55, 0], [-L.rEye * 0.85, L.rEye * 0.84], [0, L.rEye * 1.04],
        [L.rEye * 0.85, L.rEye * 0.84], [L.rEye * 1.55, 0], [L.rEye * 0.85, -L.rEye * 0.84],
        [0, -L.rEye * 1.04], [-L.rEye * 0.85, -L.rEye * 0.84]
    ];
    const eyeHole = [
        [-L.rEye * 1.10, 0], [-L.rEye * 0.60, L.rEye * 0.56], [0, L.rEye * 0.70],
        [L.rEye * 0.60, L.rEye * 0.56], [L.rEye * 1.10, 0], [L.rEye * 0.60, -L.rEye * 0.56],
        [0, -L.rEye * 0.70], [-L.rEye * 0.60, -L.rEye * 0.56]
    ];
    const bezelGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(eyeOuter, 0.075 * L.S, 0.014 * L.S, {
        holes: [eyeHole], cornerRadius: 0.018 * L.S, bevelSegments: 2
    }));
    const bezelMesh = markNamedPart(makeMesh('ward_eye_bezel', bezelGeo, matIron));
    bezelMesh.userData.allowFloat = true;
    corePivot.add(bezelMesh);
    bezelGeo.dispose();

    // Single glTF-safe volumetric core + outer halo (sole BLEND shell in asset)
    const orbGeo = new THREE.IcosahedronGeometry(L.rEye * 0.84, 2);
    const shellPair = makeVolumetricShellPair('vfx_eye_core', orbGeo, matCoreSolid, matHaloBlend, { coreScale: 0.74 });
    shellPair.coreMesh.userData.allowFloat = true;
    shellPair.haloMesh.userData.allowFloat = true;
    corePivot.add(shellPair.group);
    orbGeo.dispose();

    // Front (+Z) and Back (-Z) glossy iris + slit pupil for 360-degree readability
    const irisGeo = makeLatheProfile([
        [0, 0], [L.rEye * 0.44, 0], [L.rEye * 0.36, 0.024 * L.S], [0, 0.032 * L.S]
    ], 16);
    irisGeo.rotateX(Math.PI * 0.5);
    const slitGeo = makeBeveledExtrude([
        [0, -L.rEye * 0.30], [L.rEye * 0.11, 0], [0, L.rEye * 0.30], [-L.rEye * 0.11, 0]
    ], 0.016 * L.S, 0.003 * L.S);

    for (const [tag, sgn] of [['front', 1], ['back', -1]]) {
        const iris = makeMesh(`ward_eye_iris_${tag}`, irisGeo, matPupil);
        iris.position.set(0, 0, sgn * L.rEye * 0.52);
        if (sgn < 0) iris.rotation.y = Math.PI;
        iris.userData.allowFloat = true;
        corePivot.add(iris);

        const slit = makeMesh(`ward_eye_slit_${tag}`, slitGeo, matCoreSolid, false);
        slit.position.set(0, 0, sgn * (L.rEye * 0.52 + 0.034 * L.S));
        slit.userData.allowFloat = true;
        corePivot.add(slit);
    }
    irisGeo.dispose();
    slitGeo.dispose();

    // Upper & lower floating gilded crown crescents framing the eye
    for (const [tag, sgn] of [['upper', 1], ['lower', -1]]) {
        const arcPts = [
            [-L.rEye * 1.18, sgn * L.rEye * 1.05, 0],
            [-L.rEye * 0.55, sgn * L.rEye * 1.46, 0],
            [0, sgn * L.rEye * 1.60, 0],
            [L.rEye * 0.55, sgn * L.rEye * 1.46, 0],
            [L.rEye * 1.18, sgn * L.rEye * 1.05, 0]
        ];
        const crestGeo = bakeConvexEdgeHighlight(makeTaperedTube(
            arcPts, [0.014 * L.S, 0.028 * L.S, 0.036 * L.S, 0.028 * L.S, 0.014 * L.S],
            12, 6, { profile: 'd_trim', aspect: 1.2 }
        ));
        const crest = makeMesh(`ward_eye_crest_${tag}`, crestGeo, matBrass);
        crest.userData.allowFloat = true;
        corePivot.add(crest);
        crestGeo.dispose();
    }

    // Orbiting arcane light motes around the True Sight Eye
    const moteGeo = makeFaceted(new THREE.OctahedronGeometry(0.044 * L.S, 0));
    for (let m = 0; m < L.pillarCount; m++) {
        const ma = (m / L.pillarCount) * Math.PI * 2 + 0.4;
        const mote = makeMesh(`ward_eye_mote_${m + 1}`, moteGeo, matCoreSolid, false);
        mote.position.set(
            Math.cos(ma) * L.rAstrolabe * 0.88,
            (m % 2 === 0 ? 0.16 : -0.16) * L.S,
            Math.sin(ma) * L.rAstrolabe * 0.88
        );
        mote.userData.allowFloat = true;
        floatPivot.add(mote);
    }
    moteGeo.dispose();

    // 6. Sockets & Analytical Colliders
    addSocket('vfx_origin', animGroup, [0, L.coreY, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addSocket('top_beacon', floatPivot, [0, L.rEye * 1.75, 0], [0, 0, 0], { accepts: ['vfx_status', 'vfx_trail'] });
    addAutoCollider(backingMesh, { name: 'col_ward_plinth', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider([pedestalMesh, bezelMesh], { name: 'col_ward_body', type: 'capsule', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}