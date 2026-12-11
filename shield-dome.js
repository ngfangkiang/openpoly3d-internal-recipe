// Asset: shield_dome | Pack: vfx_mesh_pack | OpenPoly3D V1.0 Recipe
// Archetype: vfx_signifier | Rig: rotary_mechanism | Zero-Sort-Flicker MASK + Single-BLEND Dome
export const meta = {
    id: 'shield_dome',
    name: 'Aegis Shield Dome',
    pack: 'vfx_mesh_pack',
    archetype: 'vfx_signifier',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.35, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['protective_barrier', 'rotary_vfx', 'night_beacon'],
    sceneTags: ['vfx', 'shield', 'dome', 'barrier', 'forcefield', 'aegis', 'scifi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'aegis_cyan', options: ['aegis_cyan', 'solar_ward', 'plasma_violet', 'emerald_sanctuary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        radius: { type: 'number', group: 'proportion', default: 1.2, min: 0.9, max: 1.5, step: 0.15 },
        pylonCount: { type: 'number', group: 'structure', default: 6, min: 4, max: 8, step: 2 },
        hasHexCrown: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Aegis Cyber Dome', values: { colorway: 'aegis_cyan', accentColor: '', radius: 1.2, pylonCount: 6, hasHexCrown: true, nightMode: false } },
        compact_min: { label: 'Compact Field Ward', values: { colorway: 'emerald_sanctuary', accentColor: '', radius: 0.9, pylonCount: 4, hasHexCrown: false, nightMode: false } },
        grand_max: { label: 'Grand Solar Bastion', values: { colorway: 'solar_ward', accentColor: '', radius: 1.5, pylonCount: 8, hasHexCrown: true, nightMode: false } },
        night_or_state: { label: 'Night Plasma Surge', values: { colorway: 'plasma_violet', accentColor: '#FF3B6B', radius: 1.2, pylonCount: 6, hasHexCrown: false, nightMode: true } },
        alt_silhouette: { label: 'Quad-Pylon Crown', values: { colorway: 'solar_ward', accentColor: '#FF9E2C', radius: 1.35, pylonCount: 4, hasHexCrown: true, nightMode: false } }
    },
    relatedAssets: ['shield_emitter_pylon', 'arcane_barrier_rune', 'cyber_holo_beacon', 'tactical_ward_totem'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal,
        makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
        makeFaceted, bakeConvexEdgeHighlight,
        makeVfxAlphaGradient, makeVfxFlipbookTexture, makeShockwaveRingGeo, makeLightningBoltGeo,
        makeCanvasDecal, mountSurfaceDecal,
        registerMaterialEffect, registerStyleUpdater, markNamedPart,
        addSocket, addCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['aegis_cyan', 'solar_ward', 'plasma_violet', 'emerald_sanctuary'], 'aegis_cyan');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const radius = clamp(options.radius, 0.9, 1.5, 1.2);
    const pylonCount = clampInt(options.pylonCount, 4, 8, 6);
    const hasHexCrown = options.hasHexCrown !== undefined ? Boolean(options.hasHexCrown) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, radius, pylonCount, hasHexCrown, nightMode });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags
    });

    const PALETTES = {
        aegis_cyan: {
            ramp: ['#FFFFFF', '#99F6FF', '#0099FF', '#12224A'],
            glow: '#00E5FF', armor: '#38414E', trim: '#B8C4D0', backing: '#181E27'
        },
        solar_ward: {
            ramp: ['#FFFFFF', '#FFF2A6', '#F2A93B', '#5C3808'],
            glow: '#FF9E2C', armor: '#423D36', trim: '#D4A24C', backing: '#1F1B16'
        },
        plasma_violet: {
            ramp: ['#FFF0FA', '#FF8AD8', '#A832FF', '#280A42'],
            glow: '#FF3B6B', armor: '#363244', trim: '#C4B8D4', backing: '#191524'
        },
        emerald_sanctuary: {
            ramp: ['#FFFFFF', '#A8FFCF', '#1EC973', '#0B3D26'],
            glow: '#2BFF88', armor: '#34423C', trim: '#C8B878', backing: '#15201B'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.aegis_cyan;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        rDome: radius,
        rOuter: radius * 1.06,
        rInner: radius * 0.62,
        rPylonRing: radius * 0.98,
        baseH: 0.052,
        projectorH: radius * 0.24,
        projectorTopR: radius * 0.19,
        coreY: radius * 0.48,
        rCore: radius * 0.145,
        upperRingY: radius * 0.56,
        apexY: radius * 0.95,
        pylonH: radius * 0.34,
        pylonCount,
        hasHexCrown
    });

    const texHexDome = makeVfxAlphaGradient('voronoi_caustics', { size: 128, wrap: 'repeat', steps: 4, colorRamp: pal.ramp });
    const texRune = makeVfxAlphaGradient('rune_ring', { size: 128, steps: 4, colorRamp: pal.ramp });
    const texGlyph = makeVfxAlphaGradient('arcane_glyph_band', { size: 128, wrap: 'repeat', steps: 4, colorRamp: pal.ramp });
    const texPulseFlip = makeVfxFlipbookTexture('shockwave_pulse', { cols: 4, rows: 4, cellSize: 32, steps: 4, colorRamp: pal.ramp });

    const matBacking = makeMat('mat_dome_backing', 'stone_mineral', {
        color: pal.backing, roughness: 0.88, metalness: 0.04, weathering: 'subtle'
    });
    const matArmor = makeMat('mat_dome_armor', 'primary_surface', {
        color: pal.armor, roughness: 0.46, metalness: 0.32, hdrMetalness: 0.55,
        microTexture: true, microKind: 'panel_lines', weathering: 'subtle'
    });
    const matHardware = makeMat('mat_dome_hardware', 'metal_hardware', {
        color: pal.trim, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.86
    });
    const matDarkSteel = makeMat('mat_dome_dark_steel', 'secondary_trim', {
        color: '#2B313B', roughness: 0.38, metalness: 0.48, hdrMetalness: 0.72
    });
    const matDomeMask = makeMat('mat_dome_hex_mask', 'emissive_core', {
        color: '#FFFFFF', map: texHexDome, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.18, metalness: 0.02,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.78,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.78, nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matDomeHalo = makeMat('mat_dome_halo_blend', 'glass_clear', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        transparent: true, opacity: 0.26, depthWrite: false, side: THREE.FrontSide,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.15 : 0.55,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.55, nightEmissive: glowHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
    });
    const matRuneMask = makeMat('mat_dome_rune_mask', 'emissive_core', {
        color: '#FFFFFF', map: texRune, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.20, metalness: 0.0,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.80,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.80, nightEmissive: glowHex, nightEmissiveIntensity: 1.50, nightUseAccent: true
    });
    const matGlyphMask = makeMat('mat_dome_glyph_mask', 'emissive_core', {
        color: '#FFFFFF', map: texGlyph, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.20, metalness: 0.0,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.72,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.72, nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });
    const matPulseFlip = makeMat('mat_dome_pulse_flip', 'emissive_core', {
        color: '#FFFFFF', map: texPulseFlip, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.20, metalness: 0.0,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.75,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.75, nightEmissive: glowHex, nightEmissiveIntensity: 1.50, nightUseAccent: true
    });
    const matCoreSolid = makeMat('mat_dome_core_solid', 'emissive_core', {
        color: '#FFFFFF', roughness: 0.10, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.85 : 0.95,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.95, nightEmissive: glowHex, nightEmissiveIntensity: 1.85, nightUseAccent: true
    });

    const matDialDecal = makeCanvasDecal('mat_dome_dial_decal', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx.fillStyle = '#141923';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = glowHex;
        ctx.lineWidth = 6;
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.42, 0, Math.PI * 2);
        ctx.stroke();
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.28, 0, Math.PI * 2);
        ctx.stroke();
        for (let i = 0; i < 6; i++) {
            const a = (i / 6) * Math.PI * 2;
            ctx.beginPath();
            ctx.moveTo(cx + Math.cos(a) * w * 0.16, cy + Math.sin(a) * w * 0.16);
            ctx.lineTo(cx + Math.cos(a) * w * 0.40, cy + Math.sin(a) * w * 0.40);
            ctx.stroke();
        }
        ctx.fillStyle = '#FFFFFF';
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.09, 0, Math.PI * 2);
        ctx.fill();
    }, {
        size: 256, clipCircle: true, roughness: 0.22, metalness: 0.15,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.15 : 0.55,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.55, nightEmissive: glowHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
    });

    registerMaterialEffect(matDomeMask, {
        scrollUV: [0.18, -0.42],
        pulseHz: roleProfile.materialEffects.pulseHz,
        pulseAmpRange: roleProfile.materialEffects.pulseAmpRange
    });
    registerMaterialEffect(matGlyphMask, { scrollUV: [0.42, 0], pulseHz: 1.35, pulseAmpRange: [0.75, 1.25] });
    registerMaterialEffect(matPulseFlip, { flipbookGrid: [4, 4], flipbookFps: 16, pulseHz: 1.4, pulseAmpRange: [0.75, 1.30] });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.aegis_cyan;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_dome_backing) matByName.mat_dome_backing.color.set(p.backing);
        if (matByName.mat_dome_armor) matByName.mat_dome_armor.color.set(p.armor);
        if (matByName.mat_dome_hardware) matByName.mat_dome_hardware.color.set(p.trim);
        if (matByName.mat_dome_halo_blend) matByName.mat_dome_halo_blend.color.set(g);
        for (const [mName, dInt, nInt] of [
            ['mat_dome_hex_mask', 0.78, 1.55],
            ['mat_dome_halo_blend', 0.55, 1.15],
            ['mat_dome_rune_mask', 0.80, 1.50],
            ['mat_dome_glyph_mask', 0.72, 1.45],
            ['mat_dome_pulse_flip', 0.75, 1.50],
            ['mat_dome_core_solid', 0.95, 1.85],
            ['mat_dome_dial_decal', 0.55, 1.15]
        ]) {
            if (matByName[mName]) {
                setDayEmissive(matByName[mName], g, dInt);
                setNightEmissive(matByName[mName], g, nInt);
            }
        }
    });

    // 1. Daylight Dark-Backing Plinth & Metallic Bezel Collar
    const backingGeo = makeLatheProfile([
        [0, 0], [L.rOuter, 0], [L.rOuter * 1.01, L.baseH * 0.45],
        [L.rOuter * 0.96, L.baseH], [L.rDome * 0.88, L.baseH],
        [L.rDome * 0.84, L.baseH * 0.55], [L.rInner * 0.55, L.baseH * 0.55],
        [0, L.baseH * 0.48]
    ], 32);
    const backingMesh = markNamedPart(makeMesh('vfx_daylight_backing', backingGeo, matBacking));
    animGroup.add(backingMesh);
    backingGeo.dispose();

    const collarGeo = makeLatheProfile([
        [0, L.baseH * 0.56], [L.rDome * 0.95, L.baseH * 0.56],
        [L.rDome * 0.97, L.baseH + 0.014], [L.rDome * 0.91, L.baseH + 0.018],
        [L.rDome * 0.88, L.baseH * 0.56], [0, L.baseH * 0.56]
    ], 32);
    const collarMesh = markNamedPart(makeMesh('vfx_base_collar', collarGeo, matHardware));
    animGroup.add(collarMesh);
    collarGeo.dispose();

    // 2. Central Armored Emitter Pedestal + Fins + Dial Decal
    const projGeo = makeLatheProfile([
        [0, 0.012], [L.projectorTopR * 1.48, 0.012], [L.projectorTopR * 1.38, L.projectorH * 0.38],
        [L.projectorTopR * 1.12, L.projectorH * 0.65], [L.projectorTopR * 1.05, L.projectorH * 0.92],
        [L.projectorTopR * 0.94, L.projectorH], [0, L.projectorH]
    ], 24);
    const projMesh = markNamedPart(makeMesh('vfx_center_projector', projGeo, matArmor));
    animGroup.add(projMesh);
    projGeo.dispose();

    const dialSize = L.projectorTopR * 1.62;
    mountSurfaceDecal('vfx_center_dial', projMesh, matDialDecal, [dialSize, dialSize], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045
    });

    const finPts = [
        [0, 0], [L.projectorTopR * 0.72, 0], [L.projectorTopR * 0.48, L.projectorH * 0.78],
        [0, L.projectorH * 0.92]
    ];
    const finGeo = makeBeveledExtrude(finPts, 0.036, 0.008, { axis: 'z', bevelSegments: 2 });
    for (let f = 0; f < 3; f++) {
        const ang = (f / 3) * Math.PI * 2 + Math.PI / 6;
        const fin = makeMesh(`vfx_projector_fin_${f + 1}`, finGeo, matDarkSteel);
        fin.position.set(Math.cos(ang) * L.projectorTopR * 0.92, L.baseH * 0.42, Math.sin(ang) * L.projectorTopR * 0.92);
        fin.rotation.y = -ang;
        animGroup.add(fin);
    }
    finGeo.dispose();

    // Asymmetric Auxiliary Relay Conduit on Rim (4-View Detail)
    const relayGeo = makeRoundedBox(0.16, 0.11, 0.22, 0.022, 2, 2.3, 0.88);
    const relayNode = markNamedPart(makeMesh('vfx_relay_node', relayGeo, matArmor));
    const relayAng = 0.68;
    relayNode.position.set(Math.cos(relayAng) * (L.rOuter * 0.96), L.baseH + 0.036, Math.sin(relayAng) * (L.rOuter * 0.96));
    relayNode.rotation.y = -relayAng;
    animGroup.add(relayNode);
    relayGeo.dispose();

    const cablePts = [
        [Math.cos(relayAng) * (L.rOuter * 0.90), L.baseH + 0.025, Math.sin(relayAng) * (L.rOuter * 0.90)],
        [Math.cos(relayAng + 0.12) * (L.rDome * 0.62), L.baseH + 0.015, Math.sin(relayAng + 0.12) * (L.rDome * 0.62)],
        [Math.cos(relayAng + 0.04) * (L.projectorTopR * 1.15), L.baseH + 0.045, Math.sin(relayAng + 0.04) * (L.projectorTopR * 1.15)]
    ];
    const cableGeo = makeTaperedTube(cablePts, [0.022, 0.018, 0.020], 12, 8);
    const cableMesh = makeMesh('vfx_relay_cable', cableGeo, matDarkSteel);
    animGroup.add(cableMesh);
    cableGeo.dispose();

    // 3. Perimeter Field Emitter Pylons & Branched Energy Arcs
    const pylonBodyGeo = makeRoundedBox(0.115 * (L.rDome / 1.2), L.pylonH, 0.145 * (L.rDome / 1.2), 0.022, 2, 2.35, 0.72);
    const pylonClampGeo = makeRoundedBox(0.145 * (L.rDome / 1.2), L.pylonH * 0.22, 0.165 * (L.rDome / 1.2), 0.018, 2, 2.2, 1.0);
    const lensGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.052 * (L.rDome / 1.2), 0)));
    const rivetGeo = new THREE.CylinderGeometry(0.016, 0.018, 0.016, 8);

    for (let i = 0; i < L.pylonCount; i++) {
        const ang = (i / L.pylonCount) * Math.PI * 2;
        const px = Math.cos(ang) * L.rPylonRing;
        const pz = Math.sin(ang) * L.rPylonRing;

        const body = makeMesh(`vfx_pylon_body_${i + 1}`, pylonBodyGeo, matArmor);
        body.position.set(px, L.baseH + L.pylonH * 0.44, pz);
        body.rotation.y = -ang + Math.PI * 0.5;
        body.rotation.x = -0.18;
        animGroup.add(body);

        const clampMesh = makeMesh(`vfx_pylon_clamp_${i + 1}`, pylonClampGeo, matHardware);
        clampMesh.position.set(px * 0.985, L.baseH + L.pylonH * 0.68, pz * 0.985);
        clampMesh.rotation.y = -ang + Math.PI * 0.5;
        clampMesh.rotation.x = -0.18;
        animGroup.add(clampMesh);

        const lens = makeMesh(`vfx_pylon_lens_${i + 1}`, lensGeo, matCoreSolid, false);
        const lensX = Math.cos(ang) * (L.rPylonRing - 0.075);
        const lensY = L.baseH + L.pylonH * 0.88;
        const lensZ = Math.sin(ang) * (L.rPylonRing - 0.075);
        lens.position.set(lensX, lensY, lensZ);
        lens.rotation.y = -ang;
        animGroup.add(lens);

        const braceStart = [Math.cos(ang) * (L.rOuter * 1.02), L.baseH * 0.55, Math.sin(ang) * (L.rOuter * 1.02)];
        const braceEnd = [Math.cos(ang) * (L.rPylonRing - 0.02), L.baseH + L.pylonH * 0.52, Math.sin(ang) * (L.rPylonRing - 0.02)];
        makeStrutBetween(`vfx_pylon_strut_${i + 1}`, braceStart, braceEnd, [0.022, 0.016], matDarkSteel, { embed: 0.02, radialSeg: 8, parent: animGroup });

        const rivAng = ang + Math.PI / L.pylonCount;
        const rivet = makeMesh(`vfx_base_rivet_${i + 1}`, rivetGeo, matHardware);
        rivet.position.set(Math.cos(rivAng) * (L.rDome * 0.935), L.baseH + 0.018, Math.sin(rivAng) * (L.rDome * 0.935));
        animGroup.add(rivet);

        if (i % 2 === 0) {
            const boltTarget = [Math.cos(ang) * (L.rDome * 0.52), L.rDome * 0.72, Math.sin(ang) * (L.rDome * 0.52)];
            const boltGeo = makeLightningBoltGeo([lensX, lensY, lensZ], boltTarget, {
                segments: 7, jaggedness: 0.045, radius: 0.014, branches: 1, seed: 31 + i * 17
            });
            const bolt = makeMesh(`vfx_arc_bolt_${i / 2 + 1}`, boltGeo, matCoreSolid, false);
            bolt.userData.allowFloat = true;
            animGroup.add(bolt);
            boltGeo.dispose();
        }
    }
    pylonBodyGeo.dispose();
    pylonClampGeo.dispose();
    lensGeo.dispose();
    rivetGeo.dispose();

    // 4. Counter-Rotating Outer Ground Rune & Flipbook Pulse Ring
    const ringOuterPivot = markNamedPart(mountPivotAtLocal('ring_outer_pivot', animGroup, [0, L.baseH + 0.012, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 10, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    const groundRuneGeo = new THREE.RingGeometry(L.projectorTopR * 1.45, L.rDome * 0.87, 32);
    groundRuneGeo.rotateX(-Math.PI * 0.5);
    const groundRune = makeMesh('vfx_ground_rune_disc', groundRuneGeo, matRuneMask, false);
    groundRune.userData.allowFloat = true;
    ringOuterPivot.add(groundRune);
    groundRuneGeo.dispose();

    for (let a = 0; a < 3; a++) {
        const pulseArcGeo = makeShockwaveRingGeo(L.rDome * 0.84, L.rDome * 0.92, 0.16, {
            arcDeg: 96, startDeg: a * 120 + 12, waveCount: 3, radialSeg: 14
        });
        const pulseArc = makeMesh(`vfx_lower_pulse_arc_${a + 1}`, pulseArcGeo, matPulseFlip, false);
        pulseArc.position.y = 0.015;
        pulseArc.userData.allowFloat = true;
        ringOuterPivot.add(pulseArc);
        pulseArcGeo.dispose();
    }

    // 5. Counter-Rotating Upper Glyph Ring
    const ringInnerPivot = markNamedPart(mountPivotAtLocal('ring_inner_pivot', animGroup, [0, L.upperRingY, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: -18, spinAxis: 'y', bobAmpMeters: 0.03, bobHz: 0.85 }
    }));

    for (let g = 0; g < 3; g++) {
        const glyphGeo = makeShockwaveRingGeo(L.rDome * 0.68, L.rDome * 0.78, 0.13, {
            arcDeg: 102, startDeg: g * 120, waveCount: 4, radialSeg: 14
        });
        const glyphMesh = makeMesh(`vfx_upper_glyph_arc_${g + 1}`, glyphGeo, matGlyphMask, false);
        glyphMesh.userData.allowFloat = true;
        ringInnerPivot.add(glyphMesh);
        glyphGeo.dispose();
    }

    // 6. Central Y-Bobbing Aegis Energy Core (float_pivot -> core_pivot)
    const floatPivot = markNamedPart(mountPivotAtLocal('float_pivot', animGroup, [0, L.coreY, 0], {
        role: 'vfx_bobber', kind: 'prismatic_slide', axes: ['y'], limitsMeters: { y: [-0.07, 0.07] },
        idleMotion: { spinRpm: 0, spinAxis: 'y', bobAmpMeters: 0.055, bobHz: 0.9 }
    }));
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', floatPivot, [0, 0, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 24, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    const coreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.IcosahedronGeometry(L.rCore, 1)));
    const coreMesh = makeMesh('vfx_core_crystal', coreGeo, matCoreSolid, false);
    coreMesh.userData.allowFloat = true;
    corePivot.add(coreMesh);
    coreGeo.dispose();

    const gimbalGeo = new THREE.TorusGeometry(L.rCore * 1.48, 0.018, 8, 24);
    const gimbalA = makeMesh('vfx_core_ring_a', gimbalGeo, matHardware);
    gimbalA.rotation.x = Math.PI * 0.35;
    gimbalA.userData.allowFloat = true;
    corePivot.add(gimbalA);

    const gimbalB = makeMesh('vfx_core_ring_b', gimbalGeo, matDarkSteel);
    gimbalB.rotation.set(-Math.PI * 0.32, Math.PI * 0.45, 0);
    gimbalB.userData.allowFloat = true;
    corePivot.add(gimbalB);
    gimbalGeo.dispose();

    const moteGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.044 * (L.rDome / 1.2), 0)));
    for (let m = 0; m < 4; m++) {
        const ma = (m / 4) * Math.PI * 2 + 0.4;
        const mote = makeMesh(`vfx_core_mote_${m + 1}`, moteGeo, matCoreSolid, false);
        mote.position.set(Math.cos(ma) * L.rCore * 2.15, (m % 2 === 0 ? 0.09 : -0.09), Math.sin(ma) * L.rCore * 2.15);
        mote.userData.allowFloat = true;
        corePivot.add(mote);
    }
    moteGeo.dispose();

    // 7. Geodesic Hex MASK Dome + Single Outer BLEND Halo Shell (Zero Z-Sort Popping)
    const domeMaskGeo = new THREE.SphereGeometry(L.rDome * 0.90, 22, 12, 0, Math.PI * 2, 0, Math.PI * 0.50);
    const domeMask = markNamedPart(makeMesh('vfx_shield_dome_grid', domeMaskGeo, matDomeMask, false));
    domeMask.position.y = L.baseH * 0.85;
    domeMask.userData.allowFloat = true;
    animGroup.add(domeMask);
    domeMaskGeo.dispose();

    const domeHaloGeo = new THREE.SphereGeometry(L.rDome * 0.955, 24, 14, 0, Math.PI * 2, 0, Math.PI * 0.51);
    const domeHalo = markNamedPart(makeMesh('vfx_shield_dome_halo', domeHaloGeo, matDomeHalo, false));
    domeHalo.position.y = L.baseH * 0.85;
    domeHalo.userData.allowFloat = true;
    animGroup.add(domeHalo);
    domeHaloGeo.dispose();

    // 8. Optional Apex Crown & Meridian Energy Ribs (hasHexCrown structure knob)
    if (L.hasHexCrown) {
        const crownRingGeo = makeLatheProfile([
            [0, -0.018], [L.rDome * 0.24, -0.018], [L.rDome * 0.27, 0.008],
            [L.rDome * 0.21, 0.028], [L.rDome * 0.14, 0.012], [0, 0.012]
        ], 18);
        const crownRing = markNamedPart(makeMesh('vfx_apex_crown_ring', crownRingGeo, matHardware));
        crownRing.position.y = L.apexY;
        crownRing.userData.allowFloat = true;
        ringInnerPivot.add(crownRing);
        crownRingGeo.dispose();

        const apexCrystalGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.085 * (L.rDome / 1.2), 0)));
        const apexCrystal = makeMesh('vfx_apex_crystal', apexCrystalGeo, matCoreSolid, false);
        apexCrystal.position.y = L.apexY + 0.065;
        apexCrystal.scale.set(0.85, 1.35, 0.85);
        apexCrystal.userData.allowFloat = true;
        ringInnerPivot.add(apexCrystal);
        apexCrystalGeo.dispose();

        for (let r = 0; r < 3; r++) {
            const ra = (r / 3) * Math.PI * 2;
            const ribPts = [];
            for (let s = 0; s <= 6; s++) {
                const phi = (s / 6) * (Math.PI * 0.44) + 0.14;
                const rr = L.rDome * 0.925;
                ribPts.push([
                    Math.cos(ra) * Math.sin(phi) * rr,
                    Math.cos(phi) * rr + L.baseH * 0.85,
                    Math.sin(ra) * Math.sin(phi) * rr
                ]);
            }
            const ribGeo = makeTaperedTube(ribPts, [0.014, 0.020, 0.018, 0.012], 14, 6);
            const ribMesh = makeMesh(`vfx_meridian_rib_${r + 1}`, ribGeo, matHardware);
            ribMesh.userData.allowFloat = true;
            animGroup.add(ribMesh);
            ribGeo.dispose();
        }
    }

    // 9. Standard Sockets & Analytical Colliders
    addSocket('vfx_origin', animGroup, [0, L.coreY, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addSocket('core_slot', corePivot, [0, 0, 0], [0, 0, 0], { accepts: ['vfx_impact'] });

    addCollider({
        name: 'col_dome_base', type: 'box', parentNode: animGroup,
        center: [0, L.baseH * 0.5, 0], halfExtents: [L.rOuter, L.baseH * 0.5, L.rOuter], layer: 'prop'
    });
    addCollider({
        name: 'col_dome_shell', type: 'sphere', parentNode: animGroup,
        center: [0, L.rDome * 0.48, 0], radius: L.rDome * 0.96, layer: 'prop'
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}