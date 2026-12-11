// Asset: alien_warp_portal | Pack: vfx_mesh_pack | OpenPoly3D V1.0 Recipe
// Archetype: vfx_signifier | Rig: rotary_mechanism | Pivot: bottom-center
// Sculpted alien monolith warp gate with counter-rotating glyph rings, flipbook swirl, and volumetric core.

export const meta = {
    id: 'alien_warp_portal',
    name: 'Alien Warp Portal',
    pack: 'vfx_mesh_pack',
    archetype: 'vfx_signifier',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.35, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['portal_vfx', 'rotary_rune', 'night_beacon'],
    sceneTags: ['vfx', 'portal', 'alien', 'warp', 'scifi', 'vortex', 'beacon'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'xeno_cyan', options: ['xeno_cyan', 'void_magenta', 'solar_plasma'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        radius: { type: 'number', group: 'proportion', default: 1.0, min: 0.75, max: 1.35, step: 0.15 },
        pylonCount: { type: 'number', group: 'structure', default: 4, min: 2, max: 6, step: 2 },
        hasWarpVortex: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Xeno Cyan Gate', values: { colorway: 'xeno_cyan', accentColor: '', radius: 1.0, pylonCount: 4, hasWarpVortex: true, nightMode: false } },
        compact_min: { label: 'Compact Beacon Ring', values: { colorway: 'solar_plasma', accentColor: '', radius: 0.75, pylonCount: 2, hasWarpVortex: false, nightMode: false } },
        grand_max: { label: 'Grand Void Rift', values: { colorway: 'void_magenta', accentColor: '', radius: 1.35, pylonCount: 6, hasWarpVortex: true, nightMode: false } },
        night_or_state: { label: 'Night Warp Surge', values: { colorway: 'xeno_cyan', accentColor: '#00E5FF', radius: 1.05, pylonCount: 4, hasWarpVortex: true, nightMode: true } },
        alt_silhouette: { label: 'Solar Stasis Arch', values: { colorway: 'solar_plasma', accentColor: '#FF9E2C', radius: 1.20, pylonCount: 6, hasWarpVortex: false, nightMode: false } }
    },
    relatedAssets: ['alien_monolith_obelisk', 'xeno_crystal_cluster', 'sci_fi_teleporter_pad', 'plasma_shield_emitter'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
        inferPropVfxRoleProfile, makeGroup, makeMat, makeMesh, makeStrutBetween,
        mountPivotAtLocal, makeLatheProfile, makeRoundedBox, makeRecessedPanel,
        makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
        makeVfxAlphaGradient, makeVfxFlipbookTexture, makeVolumetricShellPair,
        makeShockwaveRingGeo, makeErodedVortexGeo, makeLightningBoltGeo,
        makeCanvasDecal, mountSurfaceDecal,
        registerMaterialEffect, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['xeno_cyan', 'void_magenta', 'solar_plasma'], 'xeno_cyan');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const radius = clamp(options.radius, 0.75, 1.35, 1.0);
    const pylonCount = clampInt(options.pylonCount, 2, 6, 4);
    const hasWarpVortex = options.hasWarpVortex !== undefined ? Boolean(options.hasWarpVortex) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, radius, pylonCount, hasWarpVortex, nightMode });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags
    });

    const PALETTES = {
        xeno_cyan: {
            ramp: ['#FFFFFF', '#99F6FF', '#0088FF', '#12124A'],
            glow: '#00E5FF',
            hull: '#455163',
            stone: '#232A36',
            shard: '#323E52',
            metal: '#A6B7C9'
        },
        void_magenta: {
            ramp: ['#FFF0FA', '#FF85D8', '#A61CE8', '#22083D'],
            glow: '#FF3B9A',
            hull: '#4A435C',
            stone: '#241F30',
            shard: '#392F4A',
            metal: '#C2A8B8'
        },
        solar_plasma: {
            ramp: ['#FFFFFF', '#FFE885', '#FF7A1A', '#4F1208'],
            glow: '#FF9E2C',
            hull: '#574E46',
            stone: '#2A2522',
            shard: '#423932',
            metal: '#D4A24C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.xeno_cyan;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        R: radius,
        rPlinth: radius * 1.18,
        plinthH: radius * 0.20,
        bezelH: radius * 0.045,
        rGateInner: radius * 0.68,
        rGateOuter: radius * 0.92,
        gateCenterY: radius * 1.16,
        gateDepth: radius * 0.24,
        rCore: radius * 0.20,
        vortexDepth: radius * 0.62,
        rPylonOrbit: radius * 1.02,
        pylonH: radius * 0.72,
        pylonCount,
        hasWarpVortex
    });

    const texRune = makeVfxAlphaGradient('rune_ring', { size: 128, steps: 4, colorRamp: pal.ramp });
    const texGlyph = makeVfxAlphaGradient('arcane_glyph_band', { size: 128, wrap: 'repeat', steps: 4, colorRamp: pal.ramp });
    const texVortex = makeVfxAlphaGradient('stylized_flame', { size: 128, wrap: 'repeat', steps: 4, colorRamp: pal.ramp });
    const texSwirl = makeVfxFlipbookTexture('magic_swirl', { cols: 4, rows: 4, cellSize: 64, steps: 4, colorRamp: pal.ramp });

    const matStoneBase = makeMat('mat_portal_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.04, microTexture: true, microKind: 'stone'
    });
    const matHullPrimary = makeMat('mat_portal_hull', 'primary_surface', {
        color: pal.hull, roughness: 0.44, metalness: 0.14, microTexture: true, microKind: 'panel_lines'
    });
    const matTrimDark = makeMat('mat_portal_trim', 'secondary_trim', {
        color: '#222832', roughness: 0.56, metalness: 0.28
    });
    const matAlloyMetal = makeMat('mat_portal_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.86
    });
    const matShardStone = makeMat('mat_portal_shard', 'stone_mineral', {
        color: pal.shard, roughness: 0.82, metalness: 0.08, microTexture: true, microKind: 'stone'
    });

    const matRuneMask = makeMat('mat_portal_rune_mask', 'emissive_core', {
        color: '#FFFFFF', map: texRune, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.20, metalness: 0.0,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.80,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.80, nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matGlyphMask = makeMat('mat_portal_glyph_mask', 'emissive_core', {
        color: '#FFFFFF', map: texGlyph, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.20, metalness: 0.0,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.75,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.75, nightEmissive: glowHex, nightEmissiveIntensity: 1.50, nightUseAccent: true
    });
    const matVortexMask = makeMat('mat_portal_vortex_mask', 'emissive_core', {
        color: '#FFFFFF', map: texVortex, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.22, metalness: 0.0,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.70,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.70, nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });
    const matSwirlMask = makeMat('mat_portal_swirl_mask', 'emissive_core', {
        color: '#FFFFFF', map: texSwirl, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.18, metalness: 0.0,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.78,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.78, nightEmissive: glowHex, nightEmissiveIntensity: 1.50, nightUseAccent: true
    });
    const matCoreSolid = makeMat('mat_portal_core_solid', 'emissive_core', {
        color: '#FFFFFF', roughness: 0.12, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.75 : 0.92,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.92, nightEmissive: glowHex, nightEmissiveIntensity: 1.75, nightUseAccent: true
    });
    const matHaloBlend = makeMat('mat_portal_halo_blend', 'emissive_core', {
        color: glowHex, roughness: 0.15, metalness: 0.0, transparent: true, opacity: 0.34,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.30 : 0.62,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.62, nightEmissive: glowHex, nightEmissiveIntensity: 1.30, nightUseAccent: true
    });
    const matPylonGlow = makeMat('mat_portal_pylon_glow', 'emissive_core', {
        color: '#FFFFFF', roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.40 : 0.65,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.65, nightEmissive: glowHex, nightEmissiveIntensity: 1.40, nightUseAccent: true
    });

    const matConsoleDecal = makeCanvasDecal('mat_portal_console_ui', (ctx, w, h) => {
        ctx.fillStyle = '#0D131D';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = glowHex;
        ctx.lineWidth = 6;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.44, w * 0.24, 0, Math.PI * 2);
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.44, w * 0.13, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = glowHex;
        for (let i = 0; i < 6; i++) {
            const a = (i / 6) * Math.PI * 2;
            ctx.beginPath();
            ctx.arc(w * 0.5 + Math.cos(a) * w * 0.24, h * 0.44 + Math.sin(a) * w * 0.24, 6, 0, Math.PI * 2);
            ctx.fill();
        }
        ctx.font = 'bold 26px monospace';
        ctx.textAlign = 'center';
        ctx.fillText('WARP LOCK 09', w * 0.5, h * 0.86, w * 0.82);
    }, {
        width: 256, height: 256, transparent: false, roughness: 0.22, metalness: 0.05,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35, nightEmissive: glowHex, nightEmissiveIntensity: 0.95, nightUseAccent: true
    });

    registerMaterialEffect(matRuneMask, { pulseHz: 1.1, pulseAmpRange: [0.80, 1.20] });
    registerMaterialEffect(matGlyphMask, { scrollUV: [0.40, 0], pulseHz: 1.4, pulseAmpRange: [0.75, 1.30] });
    registerMaterialEffect(matVortexMask, { scrollUV: [0, -1.4], pulseHz: 1.8, pulseAmpRange: [0.75, 1.35] });
    registerMaterialEffect(matSwirlMask, {
        flipbookGrid: [4, 4],
        flipbookFps: roleProfile.materialEffects ? roleProfile.materialEffects.flipbookFps : 16,
        pulseHz: 1.3,
        pulseAmpRange: [0.80, 1.25]
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.xeno_cyan;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_portal_stone) matByName.mat_portal_stone.color.set(p.stone);
        if (matByName.mat_portal_hull) matByName.mat_portal_hull.color.set(p.hull);
        if (matByName.mat_portal_shard) matByName.mat_portal_shard.color.set(p.shard);
        if (matByName.mat_portal_metal) matByName.mat_portal_metal.color.set(p.metal);
        for (const [mName, dInt, nInt] of [
            ['mat_portal_rune_mask', 0.80, 1.55],
            ['mat_portal_glyph_mask', 0.75, 1.50],
            ['mat_portal_vortex_mask', 0.70, 1.45],
            ['mat_portal_swirl_mask', 0.78, 1.50],
            ['mat_portal_core_solid', 0.92, 1.75],
            ['mat_portal_halo_blend', 0.62, 1.30],
            ['mat_portal_pylon_glow', 0.65, 1.40],
            ['mat_portal_console_ui', 0.35, 0.95]
        ]) {
            if (matByName[mName]) {
                setDayEmissive(matByName[mName], g, dInt);
                setNightEmissive(matByName[mName], g, nInt);
            }
        }
    });

    const plinthGroup = makeGroup('portal_plinth_group');
    animGroup.add(plinthGroup);

    const plinthGeo = makeLatheProfile([
        [0, 0],
        [L.rPlinth, 0],
        [L.rPlinth * 0.96, L.plinthH * 0.45],
        [L.rPlinth * 0.88, L.plinthH * 0.55],
        [L.rPlinth * 0.84, L.plinthH],
        [0, L.plinthH]
    ], lodSeg(16, 8));
    const plinthMesh = markNamedPart(makeMesh('portal_plinth_base', plinthGeo, matStoneBase));
    plinthGroup.add(plinthMesh);
    plinthGeo.dispose();

    const bezelGeo = makeLatheProfile([
        [0, L.plinthH - 0.01 * L.R],
        [L.rPlinth * 0.76, L.plinthH - 0.01 * L.R],
        [L.rPlinth * 0.72, L.plinthH + L.bezelH],
        [L.rPlinth * 0.58, L.plinthH + L.bezelH],
        [L.rPlinth * 0.54, L.plinthH + 0.008 * L.R],
        [0, L.plinthH + 0.008 * L.R]
    ], lodSeg(16, 8));
    const bezelMesh = markNamedPart(makeMesh('portal_emitter_bezel', bezelGeo, matTrimDark));
    plinthGroup.add(bezelMesh);
    bezelGeo.dispose();

    const rampGeo = makeRoundedBox(0.66 * L.R, L.plinthH * 0.72, 0.38 * L.R, 0.025 * L.R, { smoothness: 2.3, taper: 0.78 });
    for (const [tag, zSign] of [['front', 1], ['back', -1]]) {
        const ramp = makeMesh(`portal_ramp_${tag}`, rampGeo, matHullPrimary);
        ramp.position.set(0, L.plinthH * 0.36, zSign * (L.rPlinth * 0.92));
        ramp.rotation.x = zSign * 0.14;
        plinthGroup.add(ramp);
    }
    rampGeo.dispose();

    const archGroup = makeGroup('portal_arch_group');
    animGroup.add(archGroup);

    for (const [sideTag, sgn] of [['l', 1], ['r', -1]]) {
        const pts = [];
        const rads = [];
        const steps = 12;
        for (let i = 0; i <= steps; i++) {
            const t = i / steps;
            const ang = -Math.PI * 0.34 + t * Math.PI * 0.84;
            const px = sgn * Math.cos(ang) * L.rGateOuter;
            const py = Math.max(L.plinthH * 0.45, L.gateCenterY + Math.sin(ang) * L.rGateOuter);
            pts.push([px, py, 0]);
            const rSeg = (0.145 - Math.sin(t * Math.PI) * 0.028) * L.R;
            rads.push(rSeg);
        }
        const archGeo = makeTaperedTube(pts, rads, lodSeg(18, 10), lodSeg(10, 6), {
            profile: 'd_trim', aspect: 1.15, normalHint: [0, 0, 1]
        });
        const archMesh = markNamedPart(makeMesh(`portal_arch_${sideTag}`, archGeo, matHullPrimary));
        archGroup.add(archMesh);
        archGeo.dispose();

        const footGeo = makeRoundedBox(0.32 * L.R, 0.28 * L.R, 0.42 * L.R, 0.03 * L.R, { smoothness: 2.35, taper: 0.84 });
        const footMesh = makeMesh(`portal_arch_foot_${sideTag}`, footGeo, matTrimDark);
        footMesh.position.set(sgn * L.rGateOuter * 0.56, L.plinthH + 0.10 * L.R, 0);
        archGroup.add(footMesh);
        footGeo.dispose();

        const ventGeo = makeRecessedPanel(0.08 * L.R, 0.26 * L.R, 0.20 * L.R, 0.02 * L.R, 0.025 * L.R, 0.008 * L.R, { upAxis: sgn > 0 ? '+x' : '-x' });
        const ventMesh = makeMesh(`portal_arch_vent_${sideTag}`, ventGeo, matAlloyMetal);
        ventMesh.position.set(sgn * (L.rGateOuter + 0.08 * L.R), L.gateCenterY, 0);
        archGroup.add(ventMesh);
        ventGeo.dispose();

        const rearButtress = makeStrutBetween(
            `portal_rear_buttress_${sideTag}`,
            [sgn * L.rPlinth * 0.62, L.plinthH * 0.72, -L.rPlinth * 0.54],
            [sgn * L.rGateOuter * 0.82, L.gateCenterY - 0.10 * L.R, -0.05 * L.R],
            [0.068 * L.R, 0.048 * L.R],
            matTrimDark,
            { embed: 0.03 * L.R, radialSeg: 8, parent: archGroup }
        );
        markNamedPart(rearButtress);
    }

    const crownGeo = makeRoundedBox(0.56 * L.R, 0.28 * L.R, 0.34 * L.R, 0.035 * L.R, { smoothness: 2.4, taper: 0.80 });
    const crownMesh = markNamedPart(makeMesh('portal_crown_housing', crownGeo, matTrimDark));
    crownMesh.position.set(0, L.gateCenterY + L.rGateOuter + 0.04 * L.R, 0);
    archGroup.add(crownMesh);
    crownGeo.dispose();

    const crownGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.11 * L.R, 0)));
    const crownGem = makeMesh('portal_crown_crystal', crownGemGeo, matPylonGlow);
    crownGem.position.set(0, L.gateCenterY + L.rGateOuter + 0.16 * L.R, 0.08 * L.R);
    crownGem.rotation.set(0.25, Math.PI * 0.25, 0);
    archGroup.add(crownGem);
    crownGemGeo.dispose();

    const collarGeo = makeRoundedBox(0.14 * L.R, 0.22 * L.R, 0.32 * L.R, 0.02 * L.R, { smoothness: 2.3 });
    const rivetGeo = new THREE.CylinderGeometry(0.022 * L.R, 0.022 * L.R, 0.03 * L.R, 8);
    rivetGeo.rotateX(Math.PI * 0.5);
    for (let c = 0; c < 6; c++) {
        const ang = (-0.18 + (c / 5) * 1.36) * Math.PI;
        const cx = Math.cos(ang) * L.rGateOuter;
        const cy = L.gateCenterY + Math.sin(ang) * L.rGateOuter;
        const collar = makeMesh(`portal_arch_collar_${c + 1}`, collarGeo, matAlloyMetal);
        collar.position.set(cx, cy, 0);
        collar.rotation.z = ang;
        archGroup.add(collar);

        for (const zR of [1, -1]) {
            const riv = makeMesh(`portal_collar_rivet_${c + 1}_${zR > 0 ? 'f' : 'b'}`, rivetGeo, matTrimDark);
            riv.position.set(cx, cy, zR * 0.165 * L.R);
            archGroup.add(riv);
        }
    }
    collarGeo.dispose();
    rivetGeo.dispose();

    const consoleStandGeo = makeRoundedBox(0.28 * L.R, 0.56 * L.R, 0.24 * L.R, 0.025 * L.R, { smoothness: 2.35, taper: 0.80 });
    const consoleStand = markNamedPart(makeMesh('portal_control_console', consoleStandGeo, matHullPrimary));
    consoleStand.position.set(0.76 * L.R, L.plinthH + 0.24 * L.R, 0.62 * L.R);
    consoleStand.rotation.y = 0.52;
    plinthGroup.add(consoleStand);
    consoleStandGeo.dispose();

    const consoleBezelGeo = makeRoundedBox(0.26 * L.R, 0.06 * L.R, 0.22 * L.R, 0.015 * L.R, { smoothness: 2.2 });
    const consoleBezel = makeMesh('portal_console_top', consoleBezelGeo, matTrimDark);
    consoleBezel.position.set(0.76 * L.R, L.plinthH + 0.53 * L.R, 0.62 * L.R);
    consoleBezel.rotation.set(0.32, 0.52, 0);
    plinthGroup.add(consoleBezel);
    consoleBezelGeo.dispose();

    mountSurfaceDecal('portal_console_screen', consoleBezel, matConsoleDecal, [0.20 * L.R, 0.16 * L.R], {
        face: '+y', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: consoleBezel
    });

    makeStrutBetween(
        'portal_sensor_mast',
        [-0.78 * L.R, L.plinthH * 0.6, -0.58 * L.R],
        [-0.94 * L.R, L.plinthH + 1.12 * L.R, -0.68 * L.R],
        [0.055 * L.R, 0.028 * L.R],
        matAlloyMetal,
        { embed: 0.03 * L.R, radialSeg: 8, parent: plinthGroup }
    );
    const mastTipGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.075 * L.R, 0)));
    const mastTip = makeMesh('portal_sensor_beacon', mastTipGeo, matPylonGlow);
    mastTip.position.set(-0.94 * L.R, L.plinthH + 1.15 * L.R, -0.68 * L.R);
    plinthGroup.add(mastTip);
    mastTipGeo.dispose();

    const pylonBodyGeo = makeRoundedBox(0.16 * L.R, L.pylonH, 0.16 * L.R, 0.022 * L.R, { smoothness: 2.3, taper: 0.62 });
    const pylonCapGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.082 * L.R, 0)));
    for (let i = 0; i < L.pylonCount; i++) {
        const ang = (i / L.pylonCount) * Math.PI * 2 + Math.PI / L.pylonCount;
        const px = Math.cos(ang) * L.rPylonOrbit;
        const pz = Math.sin(ang) * L.rPylonOrbit;
        const pyMesh = makeMesh(`portal_pylon_${i + 1}`, pylonBodyGeo, matStoneBase);
        pyMesh.position.set(px, L.plinthH * 0.55 + L.pylonH * 0.44, pz);
        pyMesh.rotation.y = -ang;
        pyMesh.rotation.z = Math.cos(ang) * 0.12;
        pyMesh.rotation.x = -Math.sin(ang) * 0.12;
        plinthGroup.add(pyMesh);

        const cap = makeMesh(`portal_pylon_crystal_${i + 1}`, pylonCapGeo, matPylonGlow);
        cap.position.set(px * 0.95, L.plinthH * 0.55 + L.pylonH * 0.94, pz * 0.95);
        cap.rotation.set(0.2, ang, 0.2);
        plinthGroup.add(cap);
    }
    pylonBodyGeo.dispose();
    pylonCapGeo.dispose();

    const groundRingPivot = markNamedPart(mountPivotAtLocal('ground_ring_pivot', animGroup, [0, L.plinthH + 0.022 * L.R, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 10, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const groundRuneGeo = new THREE.RingGeometry(L.rPlinth * 0.18, L.rPlinth * 0.54, lodSeg(24, 14));
    groundRuneGeo.rotateX(-Math.PI * 0.5);
    const groundRuneMesh = makeMesh('vfx_ground_rune_disc', groundRuneGeo, matRuneMask, false);
    groundRuneMesh.userData.allowFloat = true;
    groundRingPivot.add(groundRuneMesh);
    groundRuneGeo.dispose();

    const ringOuterPivot = markNamedPart(mountPivotAtLocal('ring_outer_pivot', animGroup, [0, L.gateCenterY, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['z'],
        idleMotion: { spinRpm: 12, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    for (let a = 0; a < 4; a++) {
        const arcGeo = makeShockwaveRingGeo(L.rGateInner * 0.88, L.rGateInner * 1.06, 0.08 * L.R, {
            arcDeg: 74, startDeg: a * 90 + 8, waveCount: 2
        });
        arcGeo.rotateX(Math.PI * 0.5);
        const arcMesh = makeMesh(`vfx_outer_glyph_arc_${a + 1}`, arcGeo, matGlyphMask, false);
        arcMesh.userData.allowFloat = true;
        ringOuterPivot.add(arcMesh);
        arcGeo.dispose();
    }

    const shardGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.085 * L.R, 0)));
    for (let s = 0; s < L.pylonCount; s++) {
        const sa = (s / L.pylonCount) * Math.PI * 2;
        const sh = makeMesh(`vfx_orbit_shard_${s + 1}`, shardGeo, matShardStone);
        sh.position.set(Math.cos(sa) * L.rGateInner * 1.02, Math.sin(sa) * L.rGateInner * 1.02, (s % 2 === 0 ? 1 : -1) * 0.10 * L.R);
        sh.rotation.set(0.3, sa, 0.45);
        sh.userData.allowFloat = true;
        ringOuterPivot.add(sh);
    }
    shardGeo.dispose();

    const ringInnerPivot = markNamedPart(mountPivotAtLocal('ring_inner_pivot', animGroup, [0, L.gateCenterY, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['z'],
        idleMotion: { spinRpm: -20, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    for (let b = 0; b < 3; b++) {
        const inArcGeo = makeShockwaveRingGeo(L.rGateInner * 0.54, L.rGateInner * 0.74, 0.07 * L.R, {
            arcDeg: 98, startDeg: b * 120, waveCount: 3
        });
        inArcGeo.rotateX(Math.PI * 0.5);
        const inArcMesh = makeMesh(`vfx_inner_glyph_arc_${b + 1}`, inArcGeo, matGlyphMask, false);
        inArcMesh.userData.allowFloat = true;
        ringInnerPivot.add(inArcMesh);
        inArcGeo.dispose();
    }

    if (L.hasWarpVortex) {
        const vortexGeo = makeErodedVortexGeo(0.24 * L.R, L.rGateInner * 0.84, L.vortexDepth, {
            radialSeg: lodSeg(20, 12), heightSeg: 8, twistTurns: 1.35
        });
        vortexGeo.translate(0, -L.vortexDepth * 0.5, 0);
        vortexGeo.rotateX(Math.PI * 0.5);
        const vortexMesh = markNamedPart(makeMesh('vfx_warp_vortex_funnel', vortexGeo, matVortexMask, false));
        vortexMesh.userData.allowFloat = true;
        ringInnerPivot.add(vortexMesh);
        vortexGeo.dispose();

        const swirlGeo = new THREE.CircleGeometry(L.rGateInner * 0.78, lodSeg(24, 14));
        const swirlMesh = markNamedPart(makeMesh('vfx_warp_swirl_disc', swirlGeo, matSwirlMask, false));
        swirlMesh.userData.allowFloat = true;
        ringInnerPivot.add(swirlMesh);
        swirlGeo.dispose();

        for (let k = 0; k < 2; k++) {
            const kAng = k * Math.PI + 0.55;
            const boltGeo = makeLightningBoltGeo(
                [Math.cos(kAng) * L.rGateInner * 0.88, Math.sin(kAng) * L.rGateInner * 0.88, 0],
                [Math.cos(kAng) * L.rCore * 0.95, Math.sin(kAng) * L.rCore * 0.95, 0],
                { segments: 6, jaggedness: 0.08 * L.R, radius: 0.018 * L.R, branches: 1, seed: 41 + k * 13 }
            );
            const boltMesh = makeMesh(`vfx_warp_arc_bolt_${k + 1}`, boltGeo, matCoreSolid, false);
            boltMesh.userData.allowFloat = true;
            ringInnerPivot.add(boltMesh);
            boltGeo.dispose();
        }
    }

    const floatPivot = markNamedPart(mountPivotAtLocal('float_pivot', animGroup, [0, L.gateCenterY, 0], {
        role: 'vfx_bobber', kind: 'prismatic_slide', axes: ['y'], limitsMeters: { y: [-0.08, 0.08] },
        idleMotion: { spinRpm: 0, spinAxis: 'y', bobAmpMeters: 0.05, bobHz: 0.85 }
    }));

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', floatPivot, [0, 0, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 24, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    const orbGeo = makeFaceted(new THREE.IcosahedronGeometry(L.rCore, 1));
    const shellPair = makeVolumetricShellPair('vfx_warp_singularity', orbGeo, matCoreSolid, matHaloBlend, { coreScale: 0.72 });
    shellPair.coreMesh.userData.allowFloat = true;
    shellPair.haloMesh.userData.allowFloat = true;
    corePivot.add(shellPair.group);
    orbGeo.dispose();

    const moteGeo = makeFaceted(new THREE.OctahedronGeometry(0.048 * L.R, 0));
    for (let m = 0; m < 4; m++) {
        const ma = (m / 4) * Math.PI * 2 + 0.4;
        const mote = makeMesh(`vfx_singularity_mote_${m + 1}`, moteGeo, matCoreSolid, false);
        mote.position.set(Math.cos(ma) * 0.34 * L.R, (m % 2 === 0 ? 0.14 : -0.14) * L.R, Math.sin(ma) * 0.20 * L.R);
        mote.userData.allowFloat = true;
        corePivot.add(mote);
    }
    moteGeo.dispose();

    addSocket('vfx_origin', animGroup, [0, L.gateCenterY, 0], [0, 0, 0], { accepts: ['vfx_status', 'vfx_impact'] });
    addSocket('port_a', animGroup, [L.rPlinth * 0.92, L.plinthH * 0.5, 0], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [-L.rPlinth * 0.92, L.plinthH * 0.5, 0], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });

    addAutoCollider(plinthGroup, { name: 'col_portal_plinth', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(archGroup, { name: 'col_portal_arch', type: 'box', parentNode: animGroup, layer: 'mechanism' });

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