// Asset: swirling_portal_arch | Pack: vfx_mesh_pack | OpenPoly3D V1.0 Recipe
// Sculpted runic stone archway framing a counter-rotating glTF-zero-flicker MASK portal vortex,
// volumetric energy core, orbiting runestones, and optional flanking lightning pylons.

export const meta = {
    id: 'swirling_portal_arch',
    name: 'Swirling Portal Arch',
    pack: 'vfx_mesh_pack',
    archetype: 'vfx_signifier',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.65, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['portal_arch', 'rotary_rune', 'night_beacon', 'ground_vfx'],
    sceneTags: ['vfx', 'portal', 'arch', 'vortex', 'arcane', 'magic', 'fantasy'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 24, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'arcane_cyan', options: ['arcane_cyan', 'void_magenta', 'solar_gold'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        archScale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.15 },
        shardCount: { type: 'number', group: 'structure', default: 6, min: 4, max: 8, step: 2 },
        hasSidePylons: { type: 'boolean', group: 'structure', default: true },
        hasVortexFunnel: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Arcane Portal Arch', values: { colorway: 'arcane_cyan', accentColor: '', archScale: 1.0, shardCount: 6, hasSidePylons: true, hasVortexFunnel: true, nightMode: false } },
        compact_min: { label: 'Compact Sun Gate', values: { colorway: 'solar_gold', accentColor: '', archScale: 0.8, shardCount: 4, hasSidePylons: false, hasVortexFunnel: false, nightMode: false } },
        grand_max: { label: 'Grand Void Rift', values: { colorway: 'void_magenta', accentColor: '', archScale: 1.25, shardCount: 8, hasSidePylons: true, hasVortexFunnel: true, nightMode: false } },
        night_or_state: { label: 'Midnight Surge Gate', values: { colorway: 'arcane_cyan', accentColor: '#00E5FF', archScale: 1.05, shardCount: 6, hasSidePylons: true, hasVortexFunnel: true, nightMode: true } },
        alt_silhouette: { label: 'Solar Vortex Arch', values: { colorway: 'solar_gold', accentColor: '#FF9E2C', archScale: 1.1, shardCount: 8, hasSidePylons: false, hasVortexFunnel: true, nightMode: false } }
    },
    relatedAssets: ['golden_arcane_vortex_rune', 'arcane_waypoint_obelisk', 'runic_teleport_pad', 'astral_mage_staff'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
        makeMat, makeMesh, makeGroup, mountPivotAtLocal,
        makeRoundedBox, makeLatheProfile, makeLoftSurface, makeRecessedPanel, makeStrutBetween,
        makeFaceted, bakeConvexEdgeHighlight,
        makeVfxAlphaGradient, makeVfxFlipbookTexture, makeVolumetricShellPair,
        makeShockwaveRingGeo, makeErodedVortexGeo, makeLightningBoltGeo,
        makeCanvasDecal, mountSurfaceDecal,
        registerMaterialEffect, registerStyleUpdater, markNamedPart,
        addSocket, addCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['arcane_cyan', 'void_magenta', 'solar_gold'], 'arcane_cyan');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const archScale = clamp(options.archScale, 0.8, 1.25, 1.0);
    const shardCount = clampInt(options.shardCount, 4, 8, 6);
    const hasSidePylons = options.hasSidePylons !== undefined ? Boolean(options.hasSidePylons) : true;
    const hasVortexFunnel = options.hasVortexFunnel !== undefined ? Boolean(options.hasVortexFunnel) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, archScale, shardCount, hasSidePylons, hasVortexFunnel, nightMode });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags
    });

    const PALETTES = {
        arcane_cyan: {
            stone: '#6B7485', trim: '#3D4454', shard: '#333C4D', brass: '#D4A24C',
            glow: '#00E5FF', ramp: ['#FFFFFF', '#99F6FF', '#0077FF', '#1A0B4E']
        },
        void_magenta: {
            stone: '#5E566E', trim: '#352E42', shard: '#2C2438', brass: '#C9965B',
            glow: '#FF3B9A', ramp: ['#FFF2FA', '#FF8CE0', '#B01EFF', '#24083D']
        },
        solar_gold: {
            stone: '#807668', trim: '#4D4439', shard: '#40382E', brass: '#E0B052',
            glow: '#FF9E2C', ramp: ['#FFFFFF', '#FFF2A6', '#F2A93B', '#5C3808']
        }
    };
    const pal = PALETTES[colorway] || PALETTES.arcane_cyan;
    const glowHex = resolveHex(accentColor, pal.glow);

    const S = archScale;
    const L = strictLayout({
        S,
        rBacking: 1.48 * S,
        plinthW: 2.48 * S,
        plinthH: 0.14 * S,
        plinthD: 0.96 * S,
        upperPlinthW: 2.22 * S,
        upperPlinthH: 0.10 * S,
        upperPlinthD: 0.78 * S,
        stepTopY: 0.22 * S,
        pillarX: 0.92 * S,
        pillarW: 0.38 * S,
        pillarD: 0.42 * S,
        pillarH: 1.42 * S,
        springY: 1.60 * S,
        archSpanR: 0.92 * S,
        archRingW: 0.34 * S,
        archRingD: 0.38 * S,
        archApexY: 2.52 * S,
        portalCenterY: 1.38 * S,
        rPortalInner: 0.68 * S,
        rCore: 0.20 * S,
        vortexDepth: 0.52 * S,
        pylonX: 1.44 * S,
        pylonZ: 0.14 * S,
        pylonH: 1.08 * S,
        rPylonBase: 0.22 * S
    });

    const texSwirlFlip = makeVfxFlipbookTexture('magic_swirl', { cols: 4, rows: 4, cellSize: 64, steps: 4, colorRamp: pal.ramp });
    const texGlyph = makeVfxAlphaGradient('arcane_glyph_band', { size: 128, wrap: 'repeat', steps: 4, colorRamp: pal.ramp });
    const texVortex = makeVfxAlphaGradient('stylized_flame', { size: 128, wrap: 'repeat', steps: 4, colorRamp: pal.ramp });
    const texGroundRune = makeVfxAlphaGradient('rune_ring', { size: 128, steps: 4, colorRamp: pal.ramp });

    const matBacking = makeMat('mat_portal_backing', 'stone_mineral', {
        color: '#181D26', roughness: 0.90, metalness: 0.04
    });
    const matStone = makeMat('mat_portal_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.03,
        microTexture: true, microKind: 'stone', weathering: 'subtle'
    });
    const matTrim = makeMat('mat_portal_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.82, metalness: 0.06,
        microTexture: true, microKind: 'stone', weathering: 'subtle'
    });
    const matShard = makeMat('mat_portal_shard', 'stone_mineral', {
        color: pal.shard, roughness: 0.84, metalness: 0.08
    });
    const matBrass = makeMat('mat_portal_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.86,
        microTexture: true, microKind: 'metal'
    });
    const matSwirlMask = makeMat('mat_vfx_swirl_mask', 'emissive_core', {
        color: '#FFFFFF', map: texSwirlFlip, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.20, metalness: 0.0,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.85,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.85, nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });
    const matGlyphMask = makeMat('mat_vfx_glyph_mask', 'emissive_core', {
        color: '#FFFFFF', map: texGlyph, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.20, metalness: 0.0,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.78,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.78, nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matVortexMask = makeMat('mat_vfx_vortex_mask', 'emissive_core', {
        color: '#FFFFFF', map: texVortex, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.22, metalness: 0.0,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.72,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.72, nightEmissive: glowHex, nightEmissiveIntensity: 1.50, nightUseAccent: true
    });
    const matGroundRune = makeMat('mat_vfx_ground_rune', 'emissive_core', {
        color: '#FFFFFF', map: texGroundRune, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.22, metalness: 0.0,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.70,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.70, nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });
    const matCoreSolid = makeMat('mat_vfx_core_solid', 'emissive_core', {
        color: '#FFFFFF', roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.85 : 0.95,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.95, nightEmissive: glowHex, nightEmissiveIntensity: 1.85, nightUseAccent: true
    });
    const matHaloBlend = makeMat('mat_vfx_halo_blend', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.0, transparent: true, opacity: 0.34,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.65,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.65, nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });

    const matKeystoneDecal = makeCanvasDecal('mat_keystone_rune_decal', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#1D2330';
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.46, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = pal.brass;
        ctx.lineWidth = w * 0.055;
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.42, 0, Math.PI * 2);
        ctx.stroke();
        ctx.strokeStyle = glowHex;
        ctx.lineWidth = w * 0.032;
        ctx.beginPath();
        for (let i = 0; i < 6; i++) {
            const a = (i / 6) * Math.PI * 2 - Math.PI * 0.5;
            const px = cx + Math.cos(a) * w * 0.30;
            const py = cy + Math.sin(a) * h * 0.30;
            if (i === 0) ctx.moveTo(px, py);
            else ctx.lineTo(px, py);
        }
        ctx.closePath();
        ctx.stroke();
        ctx.fillStyle = '#FFFFFF';
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.09, 0, Math.PI * 2);
        ctx.fill();
    }, {
        size: 256, clipCircle: true, roughness: 0.35, metalness: 0.25,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.1 : 0.45,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.45, nightEmissive: glowHex, nightEmissiveIntensity: 1.1, nightUseAccent: true
    });

    registerMaterialEffect(matSwirlMask, {
        flipbookGrid: [4, 4], flipbookFps: roleProfile.materialEffects.flipbookFps || 18,
        pulseHz: 1.4, pulseAmpRange: [0.78, 1.28]
    });
    registerMaterialEffect(matGlyphMask, { scrollUV: [0.45, 0], pulseHz: 1.5, pulseAmpRange: [0.75, 1.30] });
    registerMaterialEffect(matVortexMask, { scrollUV: [0, -1.35], pulseHz: 1.8, pulseAmpRange: [0.70, 1.35] });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.arcane_cyan;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_portal_stone) matByName.mat_portal_stone.color.set(p.stone);
        if (matByName.mat_portal_trim) matByName.mat_portal_trim.color.set(p.trim);
        if (matByName.mat_portal_shard) matByName.mat_portal_shard.color.set(p.shard);
        if (matByName.mat_portal_brass) matByName.mat_portal_brass.color.set(p.brass);
        for (const [mName, dInt, nInt] of [
            ['mat_vfx_swirl_mask', 0.85, 1.65],
            ['mat_vfx_glyph_mask', 0.78, 1.55],
            ['mat_vfx_vortex_mask', 0.72, 1.50],
            ['mat_vfx_ground_rune', 0.70, 1.45],
            ['mat_vfx_core_solid', 0.95, 1.85],
            ['mat_vfx_halo_blend', 0.65, 1.35],
            ['mat_keystone_rune_decal', 0.45, 1.10]
        ]) {
            if (matByName[mName]) {
                setDayEmissive(matByName[mName], g, dInt);
                setNightEmissive(matByName[mName], g, nInt);
            }
        }
    });

    // 1. Grounded Daylight Backing & Stepped Stone Plinth
    const backingGeo = makeLatheProfile([
        [0, 0], [L.rBacking, 0], [L.rBacking, 0.016 * S], [L.rBacking * 0.92, 0.022 * S], [0, 0.022 * S]
    ], 32);
    const backingMesh = markNamedPart(makeMesh('vfx_daylight_backing', backingGeo, matBacking));
    animGroup.add(backingMesh);
    backingGeo.dispose();

    const groundRuneGeo = new THREE.RingGeometry(L.rBacking * 0.62, L.rBacking * 0.90, 32);
    groundRuneGeo.rotateX(-Math.PI * 0.5);
    const groundRuneMesh = makeMesh('vfx_ground_threshold_rune', groundRuneGeo, matGroundRune, false);
    groundRuneMesh.position.set(0, 0.028 * S, 0);
    groundRuneMesh.userData.allowFloat = true;
    animGroup.add(groundRuneMesh);
    groundRuneGeo.dispose();

    const plinthLowGeo = makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.04 * S, { smoothness: 2.3, taper: 0.96 });
    const plinthLow = markNamedPart(makeMesh('arch_plinth_lower', plinthLowGeo, matTrim));
    plinthLow.position.set(0, L.plinthH * 0.5 + 0.012 * S, 0);
    animGroup.add(plinthLow);
    plinthLowGeo.dispose();

    const plinthTopGeo = makeRoundedBox(L.upperPlinthW, L.upperPlinthH, L.upperPlinthD, 0.03 * S, { smoothness: 2.3, taper: 0.97 });
    const plinthTop = markNamedPart(makeMesh('arch_plinth_upper', plinthTopGeo, matStone));
    plinthTop.position.set(0, L.plinthH + L.upperPlinthH * 0.5, 0);
    animGroup.add(plinthTop);
    plinthTopGeo.dispose();

    const stepGeo = makeRoundedBox(1.36 * S, 0.095 * S, 0.34 * S, 0.025 * S, { smoothness: 2.25 });
    for (const [tag, zSign] of [['front', 1], ['back', -1]]) {
        const stepM = makeMesh(`arch_threshold_step_${tag}`, stepGeo, matTrim);
        stepM.position.set(0, 0.055 * S, zSign * (L.plinthD * 0.5 + 0.12 * S));
        animGroup.add(stepM);
    }
    stepGeo.dispose();

    // 2. Twin Sculpted Stone Pillars, Rear Buttresses, Recessed Rune Niches & Brass Collars
    const pedGeo = makeRoundedBox(L.pillarW * 1.24, 0.24 * S, L.pillarD * 1.22, 0.035 * S, { smoothness: 2.3, taper: 0.92 });
    const shaftGeo = makeRoundedBox(L.pillarW, L.pillarH, L.pillarD, 0.045 * S, { smoothness: 2.35, taper: 0.90 });
    const capGeo = makeRoundedBox(L.pillarW * 1.28, 0.18 * S, L.pillarD * 1.24, 0.035 * S, { smoothness: 2.3, taper: 1.06 });
    const buttressGeo = makeRoundedBox(L.pillarW * 0.62, L.pillarH * 0.64, 0.30 * S, 0.035 * S, { smoothness: 2.25, taper: 0.74 });
    const collarGeo = makeRoundedBox(L.pillarW * 1.12, 0.075 * S, L.pillarD * 1.12, 0.022 * S, { smoothness: 2.2 });
    const nicheGeo = makeRecessedPanel(L.pillarW * 0.54, L.pillarH * 0.56, 0.065 * S, 0.035 * S, 0.032 * S, 0.012 * S, { upAxis: '+z' });
    const stripGeo = makeRoundedBox(0.055 * S, L.pillarH * 0.44, 0.026 * S, 0.012 * S, { smoothness: 2.1 });
    const rivetGeo = new THREE.SphereGeometry(0.022 * S, 8, 6);

    for (const [sideTag, sgn] of [['l', -1], ['r', 1]]) {
        const pGroup = makeGroup(`arch_pillar_${sideTag}`);
        pGroup.position.set(sgn * L.pillarX, L.stepTopY - 0.02 * S, 0);
        animGroup.add(pGroup);

        const ped = makeMesh(`pillar_pedestal_${sideTag}`, pedGeo, matTrim);
        ped.position.set(0, 0.12 * S, 0);
        pGroup.add(ped);

        const shaft = markNamedPart(makeMesh(`pillar_shaft_${sideTag}`, shaftGeo, matStone));
        shaft.position.set(0, 0.20 * S + L.pillarH * 0.5 - 0.04 * S, 0);
        pGroup.add(shaft);

        const cap = makeMesh(`pillar_capital_${sideTag}`, capGeo, matTrim);
        cap.position.set(0, L.pillarH + 0.12 * S, 0);
        pGroup.add(cap);

        const buttress = makeMesh(`pillar_buttress_${sideTag}`, buttressGeo, matTrim);
        buttress.position.set(0, L.pillarH * 0.32 + 0.10 * S, -(L.pillarD * 0.5 + 0.08 * S));
        buttress.rotation.x = 0.16;
        pGroup.add(buttress);

        const niche = makeMesh(`pillar_rune_niche_${sideTag}`, nicheGeo, matTrim);
        niche.position.set(0, 0.18 * S + L.pillarH * 0.48, L.pillarD * 0.5 + 0.014 * S);
        pGroup.add(niche);

        const strip = makeMesh(`pillar_rune_crystal_${sideTag}`, stripGeo, matCoreSolid, false);
        strip.position.set(0, 0.18 * S + L.pillarH * 0.48, L.pillarD * 0.5 + 0.026 * S);
        pGroup.add(strip);

        for (const [cTag, cy] of [['low', 0.28 * S], ['high', L.pillarH + 0.01 * S]]) {
            const col = makeMesh(`pillar_collar_${sideTag}_${cTag}`, collarGeo, matBrass);
            col.position.set(0, cy, 0);
            pGroup.add(col);

            for (const rz of [-1, 1]) {
                for (const rx of [-1, 1]) {
                    const riv = makeMesh(`pillar_rivet_${sideTag}_${cTag}_${rx}_${rz}`, rivetGeo, matBrass, false);
                    riv.position.set(rx * L.pillarW * 0.44, cy, rz * (L.pillarD * 0.56 + 0.006 * S));
                    pGroup.add(riv);
                }
            }
        }
    }
    pedGeo.dispose();
    shaftGeo.dispose();
    capGeo.dispose();
    buttressGeo.dispose();
    collarGeo.dispose();
    nicheGeo.dispose();
    stripGeo.dispose();
    rivetGeo.dispose();

    // 3. Sculpted Vaulted Arch Crown, Voussoir Ribs, Keystone & Hero Asymmetry
    const archPts = [];
    const archSteps = 18;
    for (let i = 0; i <= archSteps; i++) {
        const u = i / archSteps;
        const ang = Math.PI - u * Math.PI;
        const x = Math.cos(ang) * L.archSpanR;
        const y = L.springY - 0.04 * S + Math.sin(ang) * (L.archApexY - L.springY + 0.04 * S);
        archPts.push([x, y, 0]);
    }
    const archGeo = makeLoftSurface(archPts, [
        { t: 0.0, profile: 'rect', scaleX: L.archRingD * 0.52, scaleY: L.archRingW * 0.52 },
        { t: 0.5, profile: 'rect', scaleX: L.archRingD * 0.56, scaleY: L.archRingW * 0.58 },
        { t: 1.0, profile: 'rect', scaleX: L.archRingD * 0.52, scaleY: L.archRingW * 0.52 }
    ], { tubularSeg: 28, radialSeg: 12, normalHint: [0, 0, 1], smoothCapNormals: true });
    const archMesh = markNamedPart(makeMesh('arch_crown_span', archGeo, matStone));
    animGroup.add(archMesh);
    archGeo.dispose();

    const voussoirGeo = makeRoundedBox(0.18 * S, L.archRingW * 1.16, L.archRingD * 1.14, 0.025 * S, { smoothness: 2.25 });
    const strapGeo = makeRoundedBox(0.06 * S, L.archRingW * 1.24, L.archRingD * 1.22, 0.015 * S, { smoothness: 2.15 });
    for (const [idx, frac] of [0.18, 0.34, 0.66, 0.82].entries()) {
        const ang = Math.PI - frac * Math.PI;
        const vx = Math.cos(ang) * L.archSpanR;
        const vy = L.springY - 0.04 * S + Math.sin(ang) * (L.archApexY - L.springY + 0.04 * S);
        const vMesh = makeMesh(`arch_voussoir_${idx + 1}`, voussoirGeo, matTrim);
        vMesh.position.set(vx, vy, 0);
        vMesh.rotation.z = ang - Math.PI * 0.5;
        animGroup.add(vMesh);

        const sMesh = makeMesh(`arch_brass_strap_${idx + 1}`, strapGeo, matBrass);
        sMesh.position.set(vx, vy, 0);
        sMesh.rotation.z = ang - Math.PI * 0.5;
        animGroup.add(sMesh);
    }
    voussoirGeo.dispose();
    strapGeo.dispose();

    const keystoneGeo = makeRoundedBox(0.36 * S, 0.44 * S, L.archRingD * 1.26, 0.04 * S, { smoothness: 2.3, taper: 1.16 });
    const keystone = markNamedPart(makeMesh('arch_keystone_crest', keystoneGeo, matTrim));
    keystone.position.set(0, L.archApexY + 0.04 * S, 0);
    animGroup.add(keystone);
    keystoneGeo.dispose();

    mountSurfaceDecal('keystone_decal_front', keystone, matKeystoneDecal, [0.24 * S, 0.24 * S], {
        face: '+z', shape: 'circle', surfaceOffset: 0.005, conformToSurface: 'auto'
    });
    mountSurfaceDecal('keystone_decal_back', keystone, matKeystoneDecal, [0.24 * S, 0.24 * S], {
        face: '-z', shape: 'circle', surfaceOffset: 0.005, conformToSurface: 'auto'
    });

    const finialGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.14 * S, 0)));
    const finial = makeMesh('arch_crown_finial', finialGeo, matCoreSolid, false);
    finial.position.set(0, L.archApexY + 0.36 * S, 0);
    finial.scale.set(0.75, 1.35, 0.75);
    animGroup.add(finial);
    finialGeo.dispose();

    const finialSeatGeo = makeLatheProfile([[0, 0], [0.13 * S, 0], [0.10 * S, 0.08 * S], [0, 0.08 * S]], 12);
    const finialSeat = makeMesh('arch_finial_seat', finialSeatGeo, matBrass);
    finialSeat.position.set(0, L.archApexY + 0.22 * S, 0);
    animGroup.add(finialSeat);
    finialSeatGeo.dispose();

    // Hero Asymmetry: Left Arcane Lantern Conduit vs Right Mounted Brass Sigil Shield
    const conduitBase = [-L.pillarX - L.pillarW * 0.42, L.springY - 0.14 * S, 0.04 * S];
    const conduitTip = [-L.pillarX - L.pillarW * 0.96, L.springY + 0.12 * S, 0.08 * S];
    makeStrutBetween('asym_lantern_arm', conduitBase, conduitTip, [0.036 * S, 0.026 * S], matBrass, {
        embed: 0.03 * S, radialSeg: 10, parent: animGroup
    });
    const lanternCapGeo = makeLatheProfile([[0, 0], [0.095 * S, 0], [0.065 * S, 0.08 * S], [0, 0.09 * S]], 10);
    const lanternCap = makeMesh('asym_lantern_hood', lanternCapGeo, matBrass);
    lanternCap.position.set(conduitTip[0], conduitTip[1] - 0.06 * S, conduitTip[2]);
    animGroup.add(lanternCap);
    lanternCapGeo.dispose();

    const lanternGemGeo = makeFaceted(new THREE.OctahedronGeometry(0.075 * S, 0));
    const lanternGem = makeMesh('asym_lantern_crystal', lanternGemGeo, matCoreSolid, false);
    lanternGem.position.set(conduitTip[0], conduitTip[1] - 0.15 * S, conduitTip[2]);
    lanternGem.scale.set(0.85, 1.35, 0.85);
    animGroup.add(lanternGem);
    lanternGemGeo.dispose();

    const plaqueGeo = makeRoundedBox(0.07 * S, 0.34 * S, 0.24 * S, 0.02 * S, { smoothness: 2.2 });
    const plaque = makeMesh('asym_sigil_plaque', plaqueGeo, matBrass);
    plaque.position.set(L.pillarX + L.pillarW * 0.5 + 0.02 * S, L.springY - 0.32 * S, 0);
    animGroup.add(plaque);
    plaqueGeo.dispose();

    // 4. Optional Flanking Rune Pylons & Branched Arcane Lightning Arcs
    if (hasSidePylons) {
        const pylonBaseGeo = makeLatheProfile([
            [0, 0], [L.rPylonBase * 1.18, 0], [L.rPylonBase * 1.12, 0.09 * S], [L.rPylonBase * 0.86, 0.14 * S], [0, 0.14 * S]
        ], 8);
        const pylonBodyGeo = makeRoundedBox(0.24 * S, L.pylonH * 0.72, 0.24 * S, 0.035 * S, { smoothness: 2.25, taper: 0.64 });
        const pylonCollarGeo = makeRoundedBox(0.23 * S, 0.06 * S, 0.23 * S, 0.018 * S, { smoothness: 2.15 });
        const pylonCrystalGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.11 * S, 0)));

        for (const [pTag, sgn] of [['l', -1], ['r', 1]]) {
            const px = sgn * L.pylonX;
            const pz = L.pylonZ;

            const pBase = makeMesh(`side_pylon_base_${pTag}`, pylonBaseGeo, matTrim);
            pBase.position.set(px, 0, pz);
            animGroup.add(pBase);

            const pBody = markNamedPart(makeMesh(`side_pylon_shaft_${pTag}`, pylonBodyGeo, matStone));
            pBody.position.set(px, 0.11 * S + L.pylonH * 0.36, pz);
            animGroup.add(pBody);

            const pCol = makeMesh(`side_pylon_collar_${pTag}`, pylonCollarGeo, matBrass);
            pCol.position.set(px, 0.11 * S + L.pylonH * 0.56, pz);
            animGroup.add(pCol);

            const crystalY = 0.14 * S + L.pylonH * 0.86;
            const pCrys = makeMesh(`side_pylon_crystal_${pTag}`, pylonCrystalGeo, matCoreSolid, false);
            pCrys.position.set(px, crystalY, pz);
            pCrys.scale.set(0.75, 1.45, 0.75);
            pCrys.userData.allowFloat = true;
            animGroup.add(pCrys);

            const boltGeo = makeLightningBoltGeo(
                [px, crystalY + 0.06 * S, pz],
                [sgn * L.pillarX * 0.92, L.springY + 0.18 * S, 0],
                { segments: 9, jaggedness: 0.08 * S, radius: 0.018 * S, branches: 2, seed: sgn > 0 ? 19 : 37 }
            );
            const boltMesh = makeMesh(`pylon_lightning_arc_${pTag}`, boltGeo, matCoreSolid, false);
            boltMesh.userData.allowFloat = true;
            animGroup.add(boltMesh);
            boltGeo.dispose();
        }
        pylonBaseGeo.dispose();
        pylonBodyGeo.dispose();
        pylonCollarGeo.dispose();
        pylonCrystalGeo.dispose();
    }

    // 5. Counter-Rotating Swirling Portal VFX Rig (Zero-Flicker MASK + Single BLEND Halo)
    const ringOuterPivot = markNamedPart(mountPivotAtLocal('ring_outer_pivot', animGroup, [0, L.portalCenterY, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['z'],
        idleMotion: { spinRpm: 16, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    for (let a = 0; a < 3; a++) {
        const arcGeo = makeShockwaveRingGeo(L.rPortalInner * 0.74, L.rPortalInner * 0.96, 0.08 * S, {
            arcDeg: 105, startDeg: a * 120, waveCount: 3, radialSeg: 18
        });
        arcGeo.rotateX(Math.PI * 0.5);
        const arcMesh = makeMesh(`vfx_portal_glyph_arc_${a + 1}`, arcGeo, matGlyphMask, false);
        arcMesh.userData.allowFloat = true;
        ringOuterPivot.add(arcMesh);
        arcGeo.dispose();
    }

    const shardGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.085 * S, 0)));
    for (let i = 0; i < shardCount; i++) {
        const ang = (i / shardCount) * Math.PI * 2;
        const sh = makeMesh(`vfx_orbit_runestone_${i + 1}`, shardGeo, matShard);
        const orbitR = L.rPortalInner * 0.88;
        sh.position.set(Math.cos(ang) * orbitR, Math.sin(ang) * orbitR, (i % 2 === 0 ? 0.14 : -0.14) * S);
        sh.rotation.set(0.35, 0.25, ang);
        sh.userData.allowFloat = true;
        ringOuterPivot.add(sh);
    }
    shardGeo.dispose();

    const ringInnerPivot = markNamedPart(mountPivotAtLocal('ring_inner_pivot', animGroup, [0, L.portalCenterY, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['z'],
        idleMotion: { spinRpm: -28, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const swirlDiscGeo = new THREE.RingGeometry(L.rCore * 0.68, L.rPortalInner * 0.86, 32);
    const swirlDisc = markNamedPart(makeMesh('vfx_portal_swirl_disc', swirlDiscGeo, matSwirlMask, false));
    swirlDisc.userData.allowFloat = true;
    ringInnerPivot.add(swirlDisc);
    swirlDiscGeo.dispose();

    if (hasVortexFunnel) {
        const vortexGeo = makeErodedVortexGeo(L.rCore * 0.88, L.rPortalInner * 0.78, L.vortexDepth, {
            radialSeg: 24, heightSeg: 8, twistTurns: 1.35, waistPinch: 0.24
        });
        vortexGeo.translate(0, -L.vortexDepth * 0.5, 0);
        vortexGeo.rotateX(Math.PI * 0.5);
        const vortexMesh = markNamedPart(makeMesh('vfx_portal_vortex_funnel', vortexGeo, matVortexMask, false));
        vortexMesh.userData.allowFloat = true;
        ringInnerPivot.add(vortexMesh);
        vortexGeo.dispose();
    }

    const floatPivot = markNamedPart(mountPivotAtLocal('float_pivot', animGroup, [0, L.portalCenterY, 0], {
        role: 'vfx_bobber', kind: 'prismatic_slide', axes: ['y'], limitsMeters: { y: [-0.06 * S, 0.06 * S] },
        idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0.05 * S, bobHz: 0.9 }
    }));
    const coreGeo = makeFaceted(new THREE.IcosahedronGeometry(L.rCore, 1));
    const corePair = makeVolumetricShellPair('vfx_portal_energy_core', coreGeo, matCoreSolid, matHaloBlend, { coreScale: 0.72 });
    corePair.coreMesh.userData.allowFloat = true;
    corePair.haloMesh.userData.allowFloat = true;
    floatPivot.add(corePair.group);
    coreGeo.dispose();

    const moteGeo = makeFaceted(new THREE.OctahedronGeometry(0.042 * S, 0));
    for (let m = 0; m < 4; m++) {
        const ma = (m / 4) * Math.PI * 2 + 0.4;
        const mote = makeMesh(`vfx_portal_mote_${m + 1}`, moteGeo, matCoreSolid, false);
        mote.position.set(Math.cos(ma) * L.rCore * 1.75, Math.sin(ma) * L.rCore * 1.45, (m % 2 === 0 ? 0.10 : -0.10) * S);
        mote.userData.allowFloat = true;
        floatPivot.add(mote);
    }
    moteGeo.dispose();

    // 6. Standard Socket & Passable Analytical Colliders (Base + Left/Right Pillars + Crown)
    addSocket('vfx_origin', animGroup, [0, L.portalCenterY, 0], [0, 0, 0], { accepts: ['vfx_status', 'vfx_trail'] });

    addCollider({
        name: 'col_portal_plinth', type: 'box', parentNode: animGroup,
        center: [0, L.stepTopY * 0.5, 0],
        halfExtents: [L.plinthW * 0.5, L.stepTopY * 0.5, L.plinthD * 0.5],
        layer: 'architecture'
    });
    addCollider({
        name: 'col_portal_pillar_l', type: 'box', parentNode: animGroup,
        center: [-L.pillarX, L.stepTopY + L.pillarH * 0.5, 0],
        halfExtents: [L.pillarW * 0.56, L.pillarH * 0.52, L.pillarD * 0.62],
        layer: 'architecture'
    });
    addCollider({
        name: 'col_portal_pillar_r', type: 'box', parentNode: animGroup,
        center: [L.pillarX, L.stepTopY + L.pillarH * 0.5, 0],
        halfExtents: [L.pillarW * 0.56, L.pillarH * 0.52, L.pillarD * 0.62],
        layer: 'architecture'
    });
    addCollider({
        name: 'col_portal_crown', type: 'box', parentNode: animGroup,
        center: [0, L.archApexY, 0],
        halfExtents: [L.archSpanR * 0.92, 0.24 * S, L.archRingD * 0.64],
        layer: 'architecture'
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}