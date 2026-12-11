// Asset: green_aura_ring | Pack: vfx_mesh_pack | OpenPoly3D V1.0 Recipe
// Archetype: vfx_signifier | Rig: rotary_mechanism | Pivot: bottom-center

export const meta = {
    id: 'green_aura_ring',
    name: 'Emerald Green Aura Ring',
    pack: 'vfx_mesh_pack',
    archetype: 'vfx_signifier',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.2, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['ground_vfx', 'rotary_rune', 'aura_buff', 'night_beacon'],
    sceneTags: ['vfx', 'aura', 'ring', 'green', 'emerald', 'healing', 'nature', 'rune', 'fantasy'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 38, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'emerald_vital', options: ['emerald_vital', 'jade_wind', 'venom_fel'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        radius: { type: 'number', group: 'proportion', default: 1.05, min: 0.75, max: 1.35, step: 0.15 },
        ringTiers: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        shardCount: { type: 'number', group: 'structure', default: 6, min: 4, max: 8, step: 2 },
        hasAuraCrown: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Emerald Vitality Ring',
            values: { colorway: 'emerald_vital', accentColor: '', radius: 1.05, ringTiers: 2, shardCount: 6, hasAuraCrown: true, nightMode: false }
        },
        compact_min: {
            label: 'Compact Jade Seal',
            values: { colorway: 'jade_wind', accentColor: '', radius: 0.75, ringTiers: 1, shardCount: 4, hasAuraCrown: false, nightMode: false }
        },
        grand_max: {
            label: 'Grand Fel Sanctuary',
            values: { colorway: 'venom_fel', accentColor: '', radius: 1.35, ringTiers: 3, shardCount: 8, hasAuraCrown: true, nightMode: false }
        },
        night_or_state: {
            label: 'Night Emerald Surge',
            values: { colorway: 'emerald_vital', accentColor: '#39FF88', radius: 1.05, ringTiers: 3, shardCount: 6, hasAuraCrown: true, nightMode: true }
        },
        alt_silhouette: {
            label: 'Wide Wind Ring',
            values: { colorway: 'jade_wind', accentColor: '#7DFFCE', radius: 1.20, ringTiers: 2, shardCount: 8, hasAuraCrown: false, nightMode: false }
        }
    },
    relatedAssets: ['emerald_healing_totem', 'wind_slash_arc_vfx', 'arcane_mana_crystal_pickup', 'ranger_forest_cloak'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        inferPropVfxRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal,
        makeCanvasDecal, mountSurfaceDecal,
        makeVfxAlphaGradient, makeVfxFlipbookTexture, makeVolumetricShellPair,
        makeShockwaveRingGeo, makeErodedVortexGeo, makeTaperedTube,
        makeFaceted, bakeConvexEdgeHighlight, makeLatheProfile,
        registerMaterialEffect, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['emerald_vital', 'jade_wind', 'venom_fel'], 'emerald_vital');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const radius = clamp(options.radius, 0.75, 1.35, 1.05);
    const ringTiers = clampInt(options.ringTiers, 1, 3, 2);
    const shardCount = clampInt(options.shardCount, 4, 8, 6);
    const hasAuraCrown = options.hasAuraCrown !== undefined ? Boolean(options.hasAuraCrown) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, radius, ringTiers, shardCount, hasAuraCrown, nightMode });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags
    });

    const PALETTES = {
        emerald_vital: {
            ramp: ['#F2FFF6', '#7CFFA8', '#16C45E', '#063B22'],
            glow: '#2BFF7F',
            stone: '#2E3B35',
            backing: '#141E1A',
            brass: '#C9A14A',
            seal: '#4AF58D'
        },
        jade_wind: {
            ramp: ['#F0FFFD', '#9EFFEA', '#1BC9A8', '#083A3B'],
            glow: '#3CF2C8',
            stone: '#2C3D3E',
            backing: '#131D20',
            brass: '#D4B46A',
            seal: '#7DFFCE'
        },
        venom_fel: {
            ramp: ['#F8FFE6', '#C8FF4D', '#58CC14', '#1A3805'],
            glow: '#88FF26',
            stone: '#333A2C',
            backing: '#181E14',
            brass: '#9E8C42',
            seal: '#A8FF4D'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.emerald_vital;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        R: radius,
        rOuter: radius * 0.96,
        rInner: radius * 0.56,
        rBacking: radius * 0.98,
        rBezelOuter: radius * 1.045,
        backingH: 0.016,
        bezelH: 0.024,
        outerPivotY: 0.032,
        innerPivotY: 0.14,
        coreY: radius * 0.58,
        rCore: radius * 0.19,
        rShard: radius * 0.095,
        rMote: radius * 0.048,
        crownH: radius * 0.86,
        ringTiers,
        shardCount
    });

    const texRune = makeVfxAlphaGradient('rune_ring', { size: 256, steps: 4, colorRamp: pal.ramp });
    const texGlyph = makeVfxAlphaGradient('arcane_glyph_band', { size: 256, wrap: 'repeat', steps: 4, colorRamp: pal.ramp });
    const texSwirl = makeVfxFlipbookTexture('magic_swirl', { cols: 4, rows: 4, cellSize: 64, steps: 4, colorRamp: pal.ramp });
    const texWisp = makeVfxAlphaGradient('dissolve_noise', { size: 128, wrap: 'repeat', steps: 4, colorRamp: pal.ramp });

    const matBacking = makeMat('mat_aura_backing', 'stone_mineral', {
        color: pal.backing, roughness: 0.90, metalness: 0.04, microTexture: true, microKind: 'stone'
    });
    const matStone = makeMat('mat_aura_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.84, metalness: 0.06, microTexture: true, microKind: 'stone'
    });
    const matBrass = makeMat('mat_aura_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.86
    });
    const matRuneMask = makeMat('mat_aura_rune_mask', 'emissive_core', {
        color: '#FFFFFF', map: texRune, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.20, metalness: 0.0,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.80,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.80,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matGlyphMask = makeMat('mat_aura_glyph_mask', 'emissive_core', {
        color: '#FFFFFF', map: texGlyph, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.20, metalness: 0.0,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.78,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.78,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.50, nightUseAccent: true
    });
    const matSwirlMask = makeMat('mat_aura_swirl_mask', 'emissive_core', {
        color: '#FFFFFF', map: texSwirl, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.20, metalness: 0.0,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.72,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.72,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });
    const matWispMask = makeMat('mat_aura_wisp_mask', 'emissive_core', {
        color: '#FFFFFF', map: texWisp, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.22, metalness: 0.0,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.40 : 0.70,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.70,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.40, nightUseAccent: true
    });
    const matCoreSolid = makeMat('mat_aura_core_solid', 'emissive_core', {
        color: '#E9FFF0', roughness: 0.10, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.75 : 0.92,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.92,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.75, nightUseAccent: true
    });
    const matHaloBlend = makeMat('mat_aura_halo_blend', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.0, transparent: true, opacity: 0.34,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.30 : 0.62,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.62,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.30, nightUseAccent: true
    });

    const decalSealMat = makeCanvasDecal('mat_aura_seal_decal', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rad = w * 0.46;
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = pal.seal;
        ctx.lineWidth = w * 0.018;
        ctx.beginPath();
        ctx.arc(cx, cy, rad, 0, Math.PI * 2);
        ctx.stroke();

        ctx.lineWidth = w * 0.010;
        ctx.beginPath();
        ctx.arc(cx, cy, rad * 0.74, 0, Math.PI * 2);
        ctx.stroke();

        ctx.beginPath();
        ctx.arc(cx, cy, rad * 0.38, 0, Math.PI * 2);
        ctx.stroke();

        for (let k = 0; k < 8; k++) {
            const a0 = (k / 8) * Math.PI * 2;
            const a1 = ((k + 3) / 8) * Math.PI * 2;
            ctx.beginPath();
            ctx.moveTo(cx + Math.cos(a0) * rad * 0.74, cy + Math.sin(a0) * rad * 0.74);
            ctx.lineTo(cx + Math.cos(a1) * rad * 0.74, cy + Math.sin(a1) * rad * 0.74);
            ctx.stroke();

            ctx.fillStyle = '#E8FFF1';
            ctx.beginPath();
            ctx.arc(cx + Math.cos(a0) * rad * 0.87, cy + Math.sin(a0) * rad * 0.87, w * 0.018, 0, Math.PI * 2);
            ctx.fill();
        }
    }, {
        size: 512,
        clipCircle: true,
        alphaTest: 0.25,
        roughness: 0.26,
        metalness: 0.05,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.15 : 0.45,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.45,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.15,
        nightUseAccent: true
    });

    const fxCfg = roleProfile.materialEffects || { scrollUV: [0.35, 0], pulseHz: 1.4, pulseAmpRange: [0.75, 1.30], flipbookFps: 16 };
    registerMaterialEffect(matGlyphMask, { scrollUV: [0.38, 0], pulseHz: fxCfg.pulseHz, pulseAmpRange: fxCfg.pulseAmpRange });
    registerMaterialEffect(matSwirlMask, { flipbookGrid: [4, 4], flipbookFps: fxCfg.flipbookFps || 16, pulseHz: 1.3, pulseAmpRange: [0.75, 1.25] });
    registerMaterialEffect(matWispMask, { scrollUV: [0, -1.35], pulseHz: 1.7, pulseAmpRange: [0.70, 1.32] });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.emerald_vital;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_aura_backing) matByName.mat_aura_backing.color.set(p.backing);
        if (matByName.mat_aura_stone) matByName.mat_aura_stone.color.set(p.stone);
        if (matByName.mat_aura_brass) matByName.mat_aura_brass.color.set(p.brass);
        for (const [mName, dInt, nInt] of [
            ['mat_aura_rune_mask', 0.80, 1.55],
            ['mat_aura_glyph_mask', 0.78, 1.50],
            ['mat_aura_swirl_mask', 0.72, 1.45],
            ['mat_aura_wisp_mask', 0.70, 1.40],
            ['mat_aura_core_solid', 0.92, 1.75],
            ['mat_aura_halo_blend', 0.62, 1.30],
            ['mat_aura_seal_decal', 0.45, 1.15]
        ]) {
            if (matByName[mName]) {
                setDayEmissive(matByName[mName], g, dInt);
                setNightEmissive(matByName[mName], g, nInt);
            }
        }
    });

    // Daylight contrast dark obsidian plinth + outer brass bezel ring
    const backingGeo = makeLatheProfile([
        [0, 0],
        [L.rBacking, 0],
        [L.rBacking, L.backingH * 0.7],
        [L.rBacking - 0.018, L.backingH],
        [0, L.backingH]
    ], 32);
    const backing = markNamedPart(makeMesh('vfx_daylight_backing', backingGeo, matBacking));
    animGroup.add(backing);
    backingGeo.dispose();

    const bezelGeo = makeLatheProfile([
        [L.rBacking - 0.008, 0],
        [L.rBezelOuter, 0],
        [L.rBezelOuter, L.bezelH * 0.65],
        [L.rBezelOuter - 0.016, L.bezelH],
        [L.rBacking + 0.004, L.bezelH],
        [L.rBacking - 0.008, L.backingH * 0.5],
        [L.rBacking - 0.008, 0]
    ], 32);
    const bezel = markNamedPart(makeMesh('vfx_brass_bezel', bezelGeo, matBrass));
    animGroup.add(bezel);
    bezelGeo.dispose();

    const sealDiam = L.rBacking * 1.78;
    mountSurfaceDecal('vfx_seal_decal', backing, decalSealMat, [sealDiam, sealDiam], {
        face: '+y',
        shape: 'circle',
        surfaceOffset: 0.0045,
        conformToSurface: 'auto',
        parent: animGroup
    });

    // Outer counter-rotating ground aura ring + floating emerald-etched runestones
    const ringOuterPivot = markNamedPart(mountPivotAtLocal('ring_outer_pivot', animGroup, [0, L.outerPivotY, 0], {
        role: 'vfx_spinner',
        order: 'XYZ',
        axes: ['y'],
        idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    const outerDiscGeo = new THREE.RingGeometry(L.rInner * 0.72, L.rOuter, 32);
    outerDiscGeo.rotateX(-Math.PI * 0.5);
    const outerDisc = makeMesh('vfx_ground_rune_disc', outerDiscGeo, matRuneMask, false);
    outerDisc.userData.allowFloat = true;
    ringOuterPivot.add(outerDisc);
    outerDiscGeo.dispose();

    const shardGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rShard, 0)));
    const collarGeo = makeLatheProfile([
        [L.rShard * 0.72, -0.012],
        [L.rShard * 1.05, -0.012],
        [L.rShard * 1.12, 0],
        [L.rShard * 1.05, 0.012],
        [L.rShard * 0.72, 0.012],
        [L.rShard * 0.72, -0.012]
    ], 12);

    for (let i = 0; i < L.shardCount; i++) {
        const ang = (i / L.shardCount) * Math.PI * 2;
        const rOrbit = L.rOuter * 0.89;
        const shardY = 0.16 + (i % 2) * 0.15;
        const tiltX = (rand() - 0.5) * 0.18 + 0.22;
        const tiltZ = (rand() - 0.5) * 0.18 + 0.12;

        const sh = makeMesh(`vfx_rune_shard_${i + 1}`, shardGeo, matStone);
        sh.position.set(Math.cos(ang) * rOrbit, shardY, Math.sin(ang) * rOrbit);
        sh.rotation.set(tiltX, ang, tiltZ);
        sh.scale.set(0.82, 1.38, 0.82);
        sh.userData.allowFloat = true;
        ringOuterPivot.add(sh);

        const collar = makeMesh(`vfx_shard_collar_${i + 1}`, collarGeo, matBrass);
        collar.position.set(Math.cos(ang) * rOrbit, shardY, Math.sin(ang) * rOrbit);
        collar.rotation.set(tiltX, ang, tiltZ);
        collar.userData.allowFloat = true;
        ringOuterPivot.add(collar);
    }
    shardGeo.dispose();
    collarGeo.dispose();

    // Inner counter-rotating multi-tier vertical aura shockwave rings
    const ringInnerPivot = markNamedPart(mountPivotAtLocal('ring_inner_pivot', animGroup, [0, L.innerPivotY, 0], {
        role: 'vfx_spinner',
        order: 'XYZ',
        axes: ['y'],
        idleMotion: { spinRpm: -22, spinAxis: 'y', bobAmpMeters: 0.04, bobHz: 0.85 }
    }));

    const innerSwirlGeo = new THREE.RingGeometry(L.rInner * 0.36, L.rInner * 0.84, 28);
    innerSwirlGeo.rotateX(-Math.PI * 0.5);
    const innerSwirl = makeMesh('vfx_inner_rune_disc', innerSwirlGeo, matSwirlMask, false);
    innerSwirl.userData.allowFloat = true;
    ringInnerPivot.add(innerSwirl);
    innerSwirlGeo.dispose();

    for (let t = 0; t < L.ringTiers; t++) {
        const tierRIn = L.rInner * (0.86 + t * 0.24);
        const tierROut = tierRIn + 0.16 * L.R;
        const tierY = t * 0.19 * L.R;
        const tierH = (0.14 + t * 0.035) * L.R;
        const tierMat = t % 2 === 0 ? matGlyphMask : matSwirlMask;

        for (let a = 0; a < 3; a++) {
            const startDeg = a * 120 + t * 40;
            const arcGeo = makeShockwaveRingGeo(tierRIn, tierROut, tierH, {
                arcDeg: 104,
                startDeg,
                waveCount: 3 + t,
                waveAmp: 0.025 * L.R
            });
            const arcM = makeMesh(`vfx_glyph_arc_${t + 1}_${a + 1}`, arcGeo, tierMat, false);
            arcM.position.set(0, tierY, 0);
            arcM.userData.allowFloat = true;
            ringInnerPivot.add(arcM);
            arcGeo.dispose();
        }
    }

    // Rising aura ribbon crown (structure knob)
    if (hasAuraCrown) {
        const crownVortexGeo = makeErodedVortexGeo(L.rInner * 0.62, L.rOuter * 0.84, L.crownH, {
            radialSeg: 22,
            heightSeg: 8,
            twistTurns: 1.15,
            waistPinch: 0.16
        });
        const crownVortex = markNamedPart(makeMesh('vfx_aura_crown_funnel', crownVortexGeo, matWispMask, false));
        crownVortex.position.set(0, 0.02, 0);
        crownVortex.userData.allowFloat = true;
        ringInnerPivot.add(crownVortex);
        crownVortexGeo.dispose();

        for (let w = 0; w < 3; w++) {
            const baseAng = (w / 3) * Math.PI * 2;
            const pts = [];
            const rads = [];
            for (let s = 0; s <= 7; s++) {
                const u = s / 7;
                const theta = baseAng + u * 1.65;
                const rr = L.rOuter * (0.78 - u * 0.22);
                const yy = 0.04 + u * L.crownH * 1.05;
                pts.push([Math.cos(theta) * rr, yy, Math.sin(theta) * rr]);
                rads.push((0.022 + Math.sin(u * Math.PI) * 0.032) * L.R);
            }
            const ribGeo = makeTaperedTube(pts, rads, 14, 6, {
                profile: 'ribbon',
                aspect: 2.2,
                vfxFadeEnds: true,
                normalHint: [0, 1, 0]
            });
            const ribMesh = makeMesh(`vfx_aura_ribbon_${w + 1}`, ribGeo, matGlyphMask, false);
            ribMesh.userData.allowFloat = true;
            ringOuterPivot.add(ribMesh);
            ribGeo.dispose();
        }
    }

    // Central levitating emerald aura core (single volumetric BLEND shell cap) + orbiting motes
    const floatPivot = markNamedPart(mountPivotAtLocal('float_pivot', animGroup, [0, L.coreY, 0], {
        role: 'vfx_bobber',
        kind: 'prismatic_slide',
        axes: ['y'],
        limitsMeters: { y: [-0.08, 0.08] },
        idleMotion: { spinRpm: 18, spinAxis: 'y', bobAmpMeters: 0.06, bobHz: 0.9 }
    }));

    const coreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rCore, 1)));
    const shellPair = makeVolumetricShellPair('vfx_energy_core', coreGeo, matCoreSolid, matHaloBlend, { coreScale: 0.72 });
    shellPair.coreMesh.userData.allowFloat = true;
    shellPair.haloMesh.userData.allowFloat = true;
    floatPivot.add(shellPair.group);
    coreGeo.dispose();

    const gimbalGeo = makeLatheProfile([
        [L.rCore * 1.28, -0.010],
        [L.rCore * 1.42, -0.010],
        [L.rCore * 1.46, 0],
        [L.rCore * 1.42, 0.010],
        [L.rCore * 1.28, 0.010],
        [L.rCore * 1.28, -0.010]
    ], 24);
    const gimbal = markNamedPart(makeMesh('vfx_core_gimbal', gimbalGeo, matBrass));
    gimbal.rotation.set(0.42, 0, -0.28);
    gimbal.userData.allowFloat = true;
    floatPivot.add(gimbal);
    gimbalGeo.dispose();

    const moteGeo = makeFaceted(new THREE.OctahedronGeometry(L.rMote, 0));
    for (let m = 0; m < 4; m++) {
        const ma = (m / 4) * Math.PI * 2 + 0.4;
        const mote = makeMesh(`vfx_core_mote_${m + 1}`, moteGeo, matCoreSolid, false);
        mote.position.set(
            Math.cos(ma) * L.rCore * 1.85,
            (m % 2 === 0 ? 0.12 : -0.12) * L.R,
            Math.sin(ma) * L.rCore * 1.85
        );
        mote.userData.allowFloat = true;
        floatPivot.add(mote);
    }
    moteGeo.dispose();

    addSocket('vfx_origin', animGroup, [0, L.coreY, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addAutoCollider(animGroup, { name: 'col_vfx_bounds', type: 'box', parentNode: animGroup, layer: 'prop' });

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