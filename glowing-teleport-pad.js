// Asset: glowing_teleport_pad | Pack: vfx_mesh_pack | OpenPoly3D V1.0 Recipe
// Archetype: vfx_signifier | Rig: rotary_mechanism | Pivot: bottom-center (locked)
// Features: Recessed metallic/stone pad plinth, 512px circular rune seal, counter-rotating MASK rings, pylon array, optional vortex beam, single-halo core.

export const meta = {
    id: 'glowing_teleport_pad',
    name: 'Glowing Teleport Pad',
    pack: 'vfx_mesh_pack',
    archetype: 'vfx_signifier',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.25, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['ground_vfx', 'rotary_rune', 'teleport_pad', 'night_beacon'],
    sceneTags: ['vfx', 'teleport', 'pad', 'portal', 'rune', 'scifi', 'arcane', 'beacon'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 34, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'quantum_cyan', options: ['quantum_cyan', 'solar_amber', 'void_magenta'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        radius: { type: 'number', group: 'proportion', default: 1.05, min: 0.80, max: 1.35, step: 0.15 },
        pylonCount: { type: 'number', group: 'structure', default: 4, min: 3, max: 6, step: 1 },
        hasBeamVortex: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Quantum Teleport Pad',
            values: { colorway: 'quantum_cyan', accentColor: '', radius: 1.05, pylonCount: 4, hasBeamVortex: true, nightMode: false }
        },
        compact_min: {
            label: 'Compact Relay Pad',
            values: { colorway: 'solar_amber', accentColor: '', radius: 0.80, pylonCount: 3, hasBeamVortex: false, nightMode: false }
        },
        grand_max: {
            label: 'Grand Void Gate Pad',
            values: { colorway: 'void_magenta', accentColor: '', radius: 1.35, pylonCount: 6, hasBeamVortex: true, nightMode: false }
        },
        night_or_state: {
            label: 'Night Warp Surge',
            values: { colorway: 'quantum_cyan', accentColor: '#00E5FF', radius: 1.10, pylonCount: 4, hasBeamVortex: true, nightMode: true }
        },
        alt_silhouette: {
            label: 'Solar Beacon Ring',
            values: { colorway: 'solar_amber', accentColor: '#FF9E2C', radius: 1.20, pylonCount: 6, hasBeamVortex: false, nightMode: false }
        }
    },
    relatedAssets: ['arcane_portal_arch', 'hologram_beacon_pillar', 'warp_crystal_battery', 'cyber_waypoint_marker'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal,
        makeLatheProfile, makeRoundedBox, makeFaceted, bakeConvexEdgeHighlight,
        makeVfxAlphaGradient, makeVolumetricShellPair, makeShockwaveRingGeo, makeErodedVortexGeo,
        makeCanvasDecal, mountSurfaceDecal,
        registerMaterialEffect, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['quantum_cyan', 'solar_amber', 'void_magenta'], 'quantum_cyan');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const radius = clamp(options.radius, 0.80, 1.35, 1.05);
    const pylonCount = clampInt(options.pylonCount, 3, 6, 4);
    const hasBeamVortex = options.hasBeamVortex !== undefined ? Boolean(options.hasBeamVortex) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, radius, pylonCount, hasBeamVortex, nightMode });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags
    });

    const PALETTES = {
        quantum_cyan: {
            ramp: ['#FFFFFF', '#99F6FF', '#0088FF', '#12183A'],
            glow: '#00E5FF',
            stone: '#363E4D',
            bezel: '#222834',
            deck: '#1A202B',
            metal: '#B8C4D0'
        },
        solar_amber: {
            ramp: ['#FFFFFF', '#FFF2A6', '#F2A93B', '#5C3008'],
            glow: '#FF9E2C',
            stone: '#484138',
            bezel: '#2E2822',
            deck: '#231F1B',
            metal: '#D4A24C'
        },
        void_magenta: {
            ramp: ['#FFF0FA', '#FF7AD9', '#B3198C', '#24082E'],
            glow: '#FF3B6B',
            stone: '#3B2F42',
            bezel: '#241B2B',
            deck: '#1B1422',
            metal: '#B2B8CC'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.quantum_cyan;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        rPad: radius,
        rBezelOuter: radius * 1.04,
        rBezelInner: radius * 0.70,
        rInnerDeck: radius * 0.67,
        padH: radius * 0.145,
        deckY: radius * 0.105,
        rRingOuter: radius * 0.90,
        rRingInner: radius * 0.56,
        rPylonOrbit: radius * 0.89,
        pylonH: radius * 0.44,
        vortexH: radius * 1.46,
        coreY: radius * 0.66,
        rCore: radius * 0.18,
        pylonCount,
        hasBeamVortex
    });

    const texRune = makeVfxAlphaGradient('rune_ring', { size: 128, steps: 4, colorRamp: pal.ramp });
    const texGlyph = makeVfxAlphaGradient('arcane_glyph_band', { size: 128, wrap: 'repeat', steps: 4, colorRamp: pal.ramp });
    const texFlame = makeVfxAlphaGradient('stylized_flame', { size: 128, wrap: 'repeat', steps: 4, colorRamp: pal.ramp });

    const matStone = makeMat('mat_pad_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.04, microTexture: true, microKind: 'stone'
    });
    const matBezel = makeMat('mat_pad_bezel', 'secondary_trim', {
        color: pal.bezel, roughness: 0.46, metalness: 0.48, hdrMetalness: 0.78, microTexture: true, microKind: 'panel_lines'
    });
    const matDeck = makeMat('mat_pad_deck', 'primary_surface', {
        color: pal.deck, roughness: 0.54, metalness: 0.28, hdrMetalness: 0.55
    });
    const matHardware = makeMat('mat_pad_hardware', 'metal_hardware', {
        color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88, microTexture: true, microKind: 'metal'
    });

    const matRuneMask = makeMat('mat_vfx_rune_mask', 'emissive_core', {
        color: '#FFFFFF', map: texRune, alphaTest: 0.35, side: THREE.DoubleSide,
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
        color: '#FFFFFF', map: texFlame, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.22, metalness: 0.0,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.72,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.72, nightEmissive: glowHex, nightEmissiveIntensity: 1.50, nightUseAccent: true
    });
    const matCoreSolid = makeMat('mat_vfx_core_solid', 'emissive_core', {
        color: '#FFFFFF', roughness: 0.10, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.80 : 0.95,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.95, nightEmissive: glowHex, nightEmissiveIntensity: 1.80, nightUseAccent: true
    });
    const matHaloBlend = makeMat('mat_vfx_halo_blend', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.0, transparent: true, opacity: 0.34, depthWrite: false,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.65,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.65, nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });

    const matSealDecal = makeCanvasDecal('mat_pad_seal_decal', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rMax = w * 0.46;
        ctx.fillStyle = '#121822';
        ctx.beginPath();
        ctx.arc(cx, cy, rMax, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = glowHex;
        ctx.lineWidth = w * 0.022;
        ctx.beginPath();
        ctx.arc(cx, cy, rMax * 0.92, 0, Math.PI * 2);
        ctx.stroke();

        ctx.lineWidth = w * 0.012;
        ctx.beginPath();
        ctx.arc(cx, cy, rMax * 0.72, 0, Math.PI * 2);
        ctx.stroke();

        ctx.strokeStyle = '#FFFFFF';
        ctx.lineWidth = w * 0.010;
        for (let k = 0; k < 2; k++) {
            const offset = k * (Math.PI / 6);
            ctx.beginPath();
            for (let i = 0; i < 6; i++) {
                const a = offset + (i / 6) * Math.PI * 2;
                const px = cx + Math.cos(a) * rMax * 0.70;
                const py = cy + Math.sin(a) * rMax * 0.70;
                if (i === 0) ctx.moveTo(px, py);
                else ctx.lineTo(px, py);
            }
            ctx.closePath();
            ctx.stroke();
        }

        ctx.fillStyle = glowHex;
        for (let i = 0; i < 12; i++) {
            const a = (i / 12) * Math.PI * 2;
            const px = cx + Math.cos(a) * rMax * 0.82;
            const py = cy + Math.sin(a) * rMax * 0.82;
            ctx.beginPath();
            ctx.arc(px, py, w * 0.016, 0, Math.PI * 2);
            ctx.fill();
        }

        ctx.strokeStyle = glowHex;
        ctx.lineWidth = w * 0.018;
        ctx.beginPath();
        ctx.arc(cx, cy, rMax * 0.28, 0, Math.PI * 2);
        ctx.stroke();

        ctx.fillStyle = '#FFFFFF';
        ctx.beginPath();
        ctx.arc(cx, cy, rMax * 0.11, 0, Math.PI * 2);
        ctx.fill();
    }, {
        size: 512,
        clipCircle: true,
        roughness: 0.24,
        metalness: 0.12,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.35 : 0.65,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.65,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.35,
        nightUseAccent: true
    });

    const scrollGlyph = roleProfile.materialEffects ? roleProfile.materialEffects.scrollUV : [0.32, 0];
    registerMaterialEffect(matGlyphMask, { scrollUV: [0.32, 0], pulseHz: 1.35, pulseAmpRange: [0.78, 1.28] });
    registerMaterialEffect(matVortexMask, {
        scrollUV: [0, scrollGlyph[1] !== 0 ? scrollGlyph[1] : -1.25],
        pulseHz: 1.75,
        pulseAmpRange: [0.72, 1.35]
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.quantum_cyan;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_pad_stone) matByName.mat_pad_stone.color.set(p.stone);
        if (matByName.mat_pad_bezel) matByName.mat_pad_bezel.color.set(p.bezel);
        if (matByName.mat_pad_deck) matByName.mat_pad_deck.color.set(p.deck);
        if (matByName.mat_pad_hardware) matByName.mat_pad_hardware.color.set(p.metal);
        for (const [mName, dInt, nInt] of [
            ['mat_vfx_rune_mask', 0.85, 1.65],
            ['mat_vfx_glyph_mask', 0.78, 1.55],
            ['mat_vfx_vortex_mask', 0.72, 1.50],
            ['mat_vfx_core_solid', 0.95, 1.80],
            ['mat_vfx_halo_blend', 0.65, 1.35],
            ['mat_pad_seal_decal', 0.65, 1.35]
        ]) {
            if (matByName[mName]) {
                setDayEmissive(matByName[mName], g, dInt);
                setNightEmissive(matByName[mName], g, nInt);
            }
        }
    });

    const plinthProfile = [
        [0, 0],
        [L.rBezelOuter, 0],
        [L.rBezelOuter, L.padH * 0.28],
        [L.rPad * 0.98, L.padH * 0.68],
        [L.rPad * 0.90, L.padH],
        [L.rBezelInner + 0.015 * L.rPad, L.padH],
        [L.rBezelInner, L.deckY - 0.018 * L.rPad],
        [0, L.deckY - 0.018 * L.rPad]
    ];
    const plinthGeo = makeLatheProfile(plinthProfile, 24);
    const basePlinth = markNamedPart(makeMesh('pad_base_plinth', plinthGeo, matBezel));
    animGroup.add(basePlinth);
    plinthGeo.dispose();

    const deckProfile = [
        [0, L.deckY - 0.024 * L.rPad],
        [L.rInnerDeck, L.deckY - 0.024 * L.rPad],
        [L.rInnerDeck, L.deckY],
        [0, L.deckY]
    ];
    const deckGeo = makeLatheProfile(deckProfile, 24);
    const centerDeck = markNamedPart(makeMesh('pad_center_deck', deckGeo, matDeck));
    animGroup.add(centerDeck);
    deckGeo.dispose();

    const sealDiam = L.rInnerDeck * 1.76;
    mountSurfaceDecal('pad_center_seal_decal', centerDeck, matSealDecal, [sealDiam, sealDiam], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045, parent: animGroup
    });

    const collarProfile = [
        [L.rBezelInner + 0.022 * L.rPad, L.padH - 0.010 * L.rPad],
        [L.rPad * 0.87, L.padH - 0.010 * L.rPad],
        [L.rPad * 0.85, L.padH + 0.018 * L.rPad],
        [L.rBezelInner + 0.036 * L.rPad, L.padH + 0.018 * L.rPad],
        [L.rBezelInner + 0.022 * L.rPad, L.padH - 0.010 * L.rPad]
    ];
    const collarGeo = makeLatheProfile(collarProfile, 24);
    const collarMesh = markNamedPart(makeMesh('pad_bezel_collar', collarGeo, matHardware));
    animGroup.add(collarMesh);
    collarGeo.dispose();

    const shoeGeo = makeRoundedBox(0.18 * L.rPad, 0.12 * L.rPad, 0.24 * L.rPad, 0.024 * L.rPad, { segments: 2, smoothness: 2.3, taper: 0.88 });
    const headGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.088 * L.rPad, 0)));
    const crystalGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.056 * L.rPad, 0)));
    const capProfile = [
        [0, 0],
        [0.068 * L.rPad, 0],
        [0.056 * L.rPad, 0.038 * L.rPad],
        [0, 0.038 * L.rPad]
    ];
    const capGeo = makeLatheProfile(capProfile, 12);

    for (let i = 0; i < L.pylonCount; i++) {
        const ang = (i / L.pylonCount) * Math.PI * 2 + Math.PI / L.pylonCount;
        const cosA = Math.cos(ang);
        const sinA = Math.sin(ang);
        const baseX = cosA * L.rPylonOrbit;
        const baseZ = sinA * L.rPylonOrbit;
        const tipR = L.rPylonOrbit - 0.12 * L.rPad;
        const tipX = cosA * tipR;
        const tipZ = sinA * tipR;
        const tipY = L.padH + L.pylonH;

        const shoe = makeMesh(`pad_pylon_shoe_${i + 1}`, shoeGeo, matStone);
        shoe.position.set(baseX, L.padH * 0.72, baseZ);
        shoe.rotation.y = -ang + Math.PI * 0.5;
        animGroup.add(shoe);

        makeStrutBetween(
            `pad_pylon_mast_${i + 1}`,
            [baseX, L.padH * 0.82, baseZ],
            [tipX, tipY - 0.04 * L.rPad, tipZ],
            [0.042 * L.rPad, 0.028 * L.rPad],
            matBezel,
            { embed: 0.02 * L.rPad, radialSeg: 8, parent: animGroup }
        );

        makeStrutBetween(
            `pad_pylon_conduit_${i + 1}`,
            [cosA * (L.rBezelInner + 0.02 * L.rPad), L.padH * 0.86, sinA * (L.rBezelInner + 0.02 * L.rPad)],
            [baseX, L.padH * 0.92, baseZ],
            [0.020 * L.rPad, 0.020 * L.rPad],
            matHardware,
            { embed: 0.018 * L.rPad, radialSeg: 8, parent: animGroup }
        );

        const cap = makeMesh(`pad_pylon_collar_${i + 1}`, capGeo, matHardware);
        cap.position.set(tipX, tipY - 0.06 * L.rPad, tipZ);
        animGroup.add(cap);

        const head = makeMesh(`pad_pylon_head_${i + 1}`, headGeo, matStone);
        head.position.set(tipX, tipY + 0.01 * L.rPad, tipZ);
        head.rotation.set(0.2, -ang, 0.15);
        animGroup.add(head);

        const crystal = makeMesh(`pad_pylon_crystal_${i + 1}`, crystalGeo, matCoreSolid, false);
        crystal.position.set(tipX, tipY + 0.15 * L.rPad, tipZ);
        crystal.scale.set(0.85, 1.45, 0.85);
        crystal.rotation.y = ang;
        crystal.userData.allowFloat = true;
        animGroup.add(crystal);
    }
    shoeGeo.dispose();
    headGeo.dispose();
    crystalGeo.dispose();
    capGeo.dispose();

    const consoleAng = Math.PI * 0.25;
    const consoleR = L.rBezelOuter + 0.05 * L.rPad;
    const cx = Math.cos(consoleAng) * consoleR;
    const cz = Math.sin(consoleAng) * consoleR;
    const consoleGeo = makeRoundedBox(0.22 * L.rPad, 0.24 * L.rPad, 0.16 * L.rPad, 0.022 * L.rPad, { segments: 2, smoothness: 2.35, taper: 0.90 });
    const consoleMesh = markNamedPart(makeMesh('pad_control_console', consoleGeo, matStone));
    consoleMesh.position.set(cx, 0.11 * L.rPad, cz);
    consoleMesh.rotation.y = -consoleAng + Math.PI * 0.5;
    animGroup.add(consoleMesh);
    consoleGeo.dispose();

    const statusBarGeo = makeRoundedBox(0.14 * L.rPad, 0.026 * L.rPad, 0.026 * L.rPad, 0.008 * L.rPad, { segments: 2 });
    const statusBar = makeMesh('pad_console_indicator', statusBarGeo, matCoreSolid, false);
    statusBar.position.set(cx, 0.23 * L.rPad, cz);
    statusBar.rotation.y = -consoleAng + Math.PI * 0.5;
    animGroup.add(statusBar);
    statusBarGeo.dispose();

    makeStrutBetween(
        'pad_console_bridge',
        [Math.cos(consoleAng) * (L.rBezelOuter - 0.05 * L.rPad), L.padH * 0.52, Math.sin(consoleAng) * (L.rBezelOuter - 0.05 * L.rPad)],
        [cx, L.padH * 0.60, cz],
        [0.028 * L.rPad, 0.024 * L.rPad],
        matHardware,
        { embed: 0.02 * L.rPad, radialSeg: 8, parent: animGroup }
    );

    const spinBase = roleProfile.idleMotion ? roleProfile.idleMotion.spinRpm : 14;
    const ringOuterPivot = markNamedPart(mountPivotAtLocal('ring_outer_pivot', animGroup, [0, L.padH + 0.028 * L.rPad, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: spinBase, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const outerDiscGeo = new THREE.RingGeometry(L.rRingInner * 0.84, L.rRingOuter, 28);
    outerDiscGeo.rotateX(-Math.PI * 0.5);
    const outerDisc = makeMesh('vfx_outer_rune_disc', outerDiscGeo, matRuneMask, false);
    outerDisc.userData.allowFloat = true;
    ringOuterPivot.add(outerDisc);
    outerDiscGeo.dispose();

    const runeChipGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.052 * L.rPad, 0)));
    for (let j = 0; j < 4; j++) {
        const ra = (j / 4) * Math.PI * 2;
        const chip = makeMesh(`vfx_orbit_rune_chip_${j + 1}`, runeChipGeo, matHardware);
        chip.position.set(Math.cos(ra) * L.rRingInner * 1.18, 0.07 * L.rPad + (j % 2) * 0.05 * L.rPad, Math.sin(ra) * L.rRingInner * 1.18);
        chip.rotation.set(0.3, ra, 0.2);
        chip.userData.allowFloat = true;
        ringOuterPivot.add(chip);
    }
    runeChipGeo.dispose();

    const ringInnerPivot = markNamedPart(mountPivotAtLocal('ring_inner_pivot', animGroup, [0, L.deckY + 0.14 * L.rPad, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: -Math.max(18, Math.round(spinBase * 1.5)), spinAxis: 'y', bobAmpMeters: 0.035, bobHz: 0.85 }
    }));
    for (let a = 0; a < 3; a++) {
        const arcGeo = makeShockwaveRingGeo(L.rRingInner * 0.78, L.rRingInner * 1.04, 0.13 * L.rPad, {
            arcDeg: 102, startDeg: a * 120, waveCount: 3
        });
        const arcM = makeMesh(`vfx_glyph_arc_${a + 1}`, arcGeo, matGlyphMask, false);
        arcM.userData.allowFloat = true;
        ringInnerPivot.add(arcM);
        arcGeo.dispose();
    }

    if (L.hasBeamVortex) {
        const vortexGeo = makeErodedVortexGeo(L.rInnerDeck * 0.62, L.rInnerDeck * 0.92, L.vortexH, {
            radialSeg: 20, heightSeg: 8, twistTurns: 1.15
        });
        const vortexMesh = markNamedPart(makeMesh('vfx_teleport_beam_vortex', vortexGeo, matVortexMask, false));
        vortexMesh.position.set(0, -0.04 * L.rPad, 0);
        vortexMesh.userData.allowFloat = true;
        ringInnerPivot.add(vortexMesh);
        vortexGeo.dispose();

        for (let b = 0; b < 3; b++) {
            const topArcGeo = makeShockwaveRingGeo(L.rInnerDeck * 0.66, L.rInnerDeck * 0.94, 0.09 * L.rPad, {
                arcDeg: 94, startDeg: b * 120 + 40, waveCount: 2
            });
            const topArc = makeMesh(`vfx_crown_arc_${b + 1}`, topArcGeo, matGlyphMask, false);
            topArc.position.set(0, L.vortexH * 0.74, 0);
            topArc.userData.allowFloat = true;
            ringInnerPivot.add(topArc);
            topArcGeo.dispose();
        }
    }

    const floatPivot = markNamedPart(mountPivotAtLocal('float_pivot', animGroup, [0, L.coreY, 0], {
        role: 'vfx_bobber', kind: 'prismatic_slide', axes: ['y'], limitsMeters: { y: [-0.08, 0.08] },
        idleMotion: { spinRpm: 20, spinAxis: 'y', bobAmpMeters: 0.055, bobHz: 0.90 }
    }));
    const orbGeo = makeFaceted(new THREE.IcosahedronGeometry(L.rCore, 1));
    const shellPair = makeVolumetricShellPair('vfx_teleport_core', orbGeo, matCoreSolid, matHaloBlend, { coreScale: 0.72 });
    shellPair.coreMesh.userData.allowFloat = true;
    shellPair.haloMesh.userData.allowFloat = true;
    floatPivot.add(shellPair.group);
    orbGeo.dispose();

    const moteGeo = makeFaceted(new THREE.OctahedronGeometry(0.046 * L.rPad, 0));
    for (let m = 0; m < 4; m++) {
        const ma = (m / 4) * Math.PI * 2 + 0.4;
        const mote = makeMesh(`vfx_core_mote_${m + 1}`, moteGeo, matCoreSolid, false);
        mote.position.set(Math.cos(ma) * 0.34 * L.rPad, (m % 2 === 0 ? 0.12 : -0.12) * L.rPad, Math.sin(ma) * 0.34 * L.rPad);
        mote.userData.allowFloat = true;
        floatPivot.add(mote);
    }
    moteGeo.dispose();

    addSocket('vfx_origin', animGroup, [0, L.coreY, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addSocket('top_stack', animGroup, [0, L.deckY, 0], [0, 0, 0], { accepts: ['character_rider', 'prop_small'] });
    addAutoCollider(basePlinth, { name: 'col_pad_base', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(animGroup, { name: 'col_teleport_bounds', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}