// Asset: airstrike_flare_beacon | Pack: world_signifier_pack | OpenPoly3D V1.0 Recipe
// Tactical ground-deployed airstrike flare beacon with daylight dark-backing reticle,
// rotary strobe collar, zero-flicker MASK flare plume flipbook, and floating target chevron.

export const meta = {
    id: 'airstrike_flare_beacon',
    name: 'Airstrike Flare Beacon',
    pack: 'world_signifier_pack',
    archetype: 'vfx_signifier',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.05, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['tactical_beacon', 'rotary_reticle', 'airstrike_signifier', 'night_beacon'],
    sceneTags: ['vfx', 'beacon', 'flare', 'airstrike', 'tactical', 'military', 'scifi', 'signifier', 'target'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 28, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'crimson_strike', options: ['crimson_strike', 'amber_orbital', 'cyan_recon'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        radius: { type: 'number', group: 'proportion', default: 1.0, min: 0.75, max: 1.35, step: 0.15 },
        finCount: { type: 'number', group: 'structure', default: 4, min: 3, max: 6, step: 1 },
        hasFlarePlume: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Crimson Airstrike Flare', values: { colorway: 'crimson_strike', accentColor: '', radius: 1.0, finCount: 4, hasFlarePlume: true, nightMode: false } },
        compact_min: { label: 'Compact Orbital Marker', values: { colorway: 'amber_orbital', accentColor: '', radius: 0.75, finCount: 3, hasFlarePlume: false, nightMode: false } },
        grand_max: { label: 'Grand Heavy Strike Zone', values: { colorway: 'crimson_strike', accentColor: '', radius: 1.35, finCount: 6, hasFlarePlume: true, nightMode: false } },
        night_or_state: { label: 'Night Airstrike Surge', values: { colorway: 'crimson_strike', accentColor: '#FF3B30', radius: 1.05, finCount: 4, hasFlarePlume: true, nightMode: true } },
        alt_silhouette: { label: 'Cyan Recon Targeter', values: { colorway: 'cyan_recon', accentColor: '#00E5FF', radius: 1.20, finCount: 5, hasFlarePlume: false, nightMode: false } }
    },
    relatedAssets: ['tactical_orbital_laser_strike', 'supply_drop_smoke_marker', 'recon_radar_drone_beacon', 'hazard_perimeter_holo_pylon'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal,
        makeLatheProfile, makeRoundedBox, makeBeveledExtrude, makeTaperedTube, makeRecessedPanel,
        makeFaceted, bakeConvexEdgeHighlight,
        makeVfxAlphaGradient, makeVfxFlipbookTexture, makeVolumetricShellPair, makeShockwaveRingGeo, makeErodedVortexGeo,
        makeCanvasDecal, mountSurfaceDecal, inferPropVfxRoleProfile,
        registerMaterialEffect, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['crimson_strike', 'amber_orbital', 'cyan_recon'], 'crimson_strike');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const radius = clamp(options.radius, 0.75, 1.35, 1.0);
    const finCount = clampInt(options.finCount, 3, 6, 4);
    const hasFlarePlume = options.hasFlarePlume !== undefined ? Boolean(options.hasFlarePlume) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, radius, finCount, hasFlarePlume, nightMode });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, hostRoleTrack: 'scifi_trooper'
    });

    const PALETTES = {
        crimson_strike: {
            ramp: ['#FFFFFF', '#FFD166', '#FF3B30', '#5A0B14'],
            glow: '#FF3B30',
            body: '#4A5248',
            trim: '#D97B29',
            darkMetal: '#262B33',
            brass: '#C99A45'
        },
        amber_orbital: {
            ramp: ['#FFFFFF', '#FFF2A6', '#FF9E2C', '#5C2C06'],
            glow: '#FF9E2C',
            body: '#4C5460',
            trim: '#E0A82E',
            darkMetal: '#232830',
            brass: '#D4A24C'
        },
        cyan_recon: {
            ramp: ['#FFFFFF', '#A6F6FF', '#00B8FF', '#0C2C54'],
            glow: '#00E5FF',
            body: '#3C4A59',
            trim: '#4EA8DE',
            darkMetal: '#1F2630',
            brass: '#B8C4D0'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.crimson_strike;
    const glowHex = resolveHex(accentColor, pal.glow);

    const S = radius;
    const L = strictLayout({
        S,
        rOuter: 0.96 * S,
        rInner: 0.58 * S,
        rBacking: 1.00 * S,
        backingH: 0.022 * S,
        decalDiam: 1.64 * S,
        rHousing: 0.25 * S,
        housingH: 0.14 * S,
        rCanister: 0.165 * S,
        canisterBotY: 0.14 * S,
        canisterH: 0.36 * S,
        canisterMidY: 0.32 * S,
        canisterTopY: 0.50 * S,
        rNozzle: 0.115 * S,
        nozzleTopY: 0.60 * S,
        rCage: 0.185 * S,
        cageTopY: 0.68 * S,
        rotorY: 0.45 * S,
        rFootPos: 0.42 * S,
        footW: 0.105 * S,
        footH: 0.055 * S,
        footD: 0.135 * S,
        radioD: 0.075 * S,
        radioH: 0.17 * S,
        radioW: 0.115 * S,
        battW: 0.13 * S,
        battH: 0.19 * S,
        battD: 0.075 * S,
        coreY: 0.61 * S,
        rCore: 0.088 * S,
        plumeH: 1.18 * S,
        chevronY: hasFlarePlume ? 1.82 * S : 0.96 * S,
        chevW: 0.34 * S,
        chevH: 0.28 * S,
        chevD: 0.045 * S,
        spinOuterRpm: Math.max(10, Math.round((roleProfile.idleMotion.spinRpm || 14) * 0.7)),
        spinInnerRpm: -Math.max(16, Math.round((roleProfile.idleMotion.spinRpm || 18) * 1.15))
    });

    const texReticle = makeVfxAlphaGradient('rune_ring', { size: 128, steps: 4, colorRamp: pal.ramp });
    const texScan = makeVfxAlphaGradient('arcane_glyph_band', { size: 128, wrap: 'repeat', steps: 4, colorRamp: pal.ramp });
    const texPlumeFlip = makeVfxFlipbookTexture('stylized_flame', { cols: 4, rows: 4, cellSize: 64, steps: 4, colorRamp: pal.ramp });

    const matBacking = makeMat('mat_beacon_backing', 'stone_mineral', {
        color: '#191E26', roughness: 0.88, metalness: 0.06, aoMode: 'cool'
    });
    const matBody = makeMat('mat_beacon_body', 'primary_surface', {
        color: pal.body, roughness: 0.56, metalness: 0.22, microTexture: true, microKind: 'panel_lines'
    });
    const matTrim = makeMat('mat_beacon_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.44, metalness: 0.14
    });
    const matDarkMetal = makeMat('mat_beacon_dark_metal', 'metal_hardware', {
        color: pal.darkMetal, roughness: 0.36, metalness: 0.48, hdrMetalness: 0.78
    });
    const matHardware = makeMat('mat_beacon_hardware', 'metal_hardware', {
        color: pal.brass, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.86
    });
    const matLensGlass = makeMat('mat_beacon_lens_glass', 'glass_clear', {
        color: glowHex, roughness: 0.12, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.75,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.75, nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matReticleMask = makeMat('mat_vfx_reticle_mask', 'emissive_core', {
        color: '#FFFFFF', map: texReticle, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.22, metalness: 0.0,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.85,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.85, nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });
    const matScanMask = makeMat('mat_vfx_scan_mask', 'emissive_core', {
        color: '#FFFFFF', map: texScan, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.22, metalness: 0.0,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.78,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.78, nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matPlumeMask = makeMat('mat_vfx_plume_mask', 'emissive_core', {
        color: '#FFFFFF', map: texPlumeFlip, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.24, metalness: 0.0,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.60 : 0.82,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.82, nightEmissive: glowHex, nightEmissiveIntensity: 1.60, nightUseAccent: true
    });
    const matCoreSolid = makeMat('mat_vfx_core_solid', 'emissive_core', {
        color: '#FFFFFF', roughness: 0.10, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.85 : 0.98,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.98, nightEmissive: glowHex, nightEmissiveIntensity: 1.85, nightUseAccent: true
    });
    const matHaloBlend = makeMat('mat_vfx_halo_blend', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.0, transparent: true, opacity: 0.36,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.40 : 0.68,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.68, nightEmissive: glowHex, nightEmissiveIntensity: 1.40, nightUseAccent: true
    });

    const matGroundDecal = makeCanvasDecal('mat_beacon_ground_decal', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#1E242E';
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.48, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = '#384354';
        ctx.lineWidth = w * 0.018;
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.43, 0, Math.PI * 2);
        ctx.stroke();

        ctx.strokeStyle = pal.trim;
        ctx.lineWidth = w * 0.022;
        for (let i = 0; i < 4; i++) {
            const a0 = i * Math.PI * 0.5 + 0.18;
            const a1 = a0 + 0.65;
            ctx.beginPath();
            ctx.arc(cx, cy, w * 0.36, a0, a1);
            ctx.stroke();
        }

        ctx.strokeStyle = '#9BA8BA';
        ctx.lineWidth = w * 0.012;
        for (let i = 0; i < 4; i++) {
            const a = i * Math.PI * 0.5;
            ctx.beginPath();
            ctx.moveTo(cx + Math.cos(a) * w * 0.16, cy + Math.sin(a) * w * 0.16);
            ctx.lineTo(cx + Math.cos(a) * w * 0.45, cy + Math.sin(a) * w * 0.45);
            ctx.stroke();
        }

        ctx.fillStyle = pal.trim;
        ctx.font = `bold ${Math.round(w * 0.068)}px monospace`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('AIRSTRIKE ZONE', cx, cy + w * 0.25, w * 0.58);
    }, {
        size: 512, roughness: 0.72, metalness: 0.08, clipCircle: true, alphaTest: 0.15
    });

    registerMaterialEffect(matScanMask, { scrollUV: [0.42, 0], pulseHz: 1.8, pulseAmpRange: [0.78, 1.32] });
    registerMaterialEffect(matPlumeMask, {
        flipbookGrid: [4, 4], flipbookFps: 18, scrollUV: [0, -1.5], pulseHz: 2.2, pulseAmpRange: [0.80, 1.35]
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.crimson_strike;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_beacon_body) matByName.mat_beacon_body.color.set(p.body);
        if (matByName.mat_beacon_trim) matByName.mat_beacon_trim.color.set(p.trim);
        if (matByName.mat_beacon_dark_metal) matByName.mat_beacon_dark_metal.color.set(p.darkMetal);
        if (matByName.mat_beacon_hardware) matByName.mat_beacon_hardware.color.set(p.brass);
        if (matByName.mat_beacon_lens_glass) matByName.mat_beacon_lens_glass.color.set(g);
        if (matByName.mat_vfx_halo_blend) matByName.mat_vfx_halo_blend.color.set(g);
        for (const [mName, dInt, nInt] of [
            ['mat_beacon_lens_glass', 0.75, 1.55],
            ['mat_vfx_reticle_mask', 0.85, 1.65],
            ['mat_vfx_scan_mask', 0.78, 1.55],
            ['mat_vfx_plume_mask', 0.82, 1.60],
            ['mat_vfx_core_solid', 0.98, 1.85],
            ['mat_vfx_halo_blend', 0.68, 1.40]
        ]) {
            if (matByName[mName]) {
                setDayEmissive(matByName[mName], g, dInt);
                setNightEmissive(matByName[mName], g, nInt);
            }
        }
    });

    // 1. Daylight Dark-Backing Ground Plate + Tactical Reticle Decal
    const backingGeo = makeLatheProfile([
        [0, 0],
        [L.rBacking, 0],
        [L.rBacking, L.backingH * 0.62],
        [L.rBacking * 0.94, L.backingH],
        [0, L.backingH]
    ], 32);
    const backingMesh = markNamedPart(makeMesh('vfx_daylight_backing', backingGeo, matBacking));
    animGroup.add(backingMesh);
    backingGeo.dispose();

    mountSurfaceDecal('beacon_ground_decal', backingMesh, matGroundDecal, [L.decalDiam, L.decalDiam], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045
    });

    // 2. Primary Tactical Flare Canister & Armored Base Housing
    const housingGeo = makeLatheProfile([
        [0, L.backingH - 0.006 * S],
        [L.rHousing, L.backingH - 0.006 * S],
        [L.rHousing * 0.96, L.backingH + L.housingH * 0.45],
        [L.rHousing * 0.80, L.backingH + L.housingH],
        [0, L.backingH + L.housingH]
    ], 16);
    const housingMesh = markNamedPart(makeMesh('beacon_base_housing', housingGeo, matDarkMetal));
    animGroup.add(housingMesh);
    housingGeo.dispose();

    const canisterGeo = makeLatheProfile([
        [0, L.canisterBotY - 0.015 * S],
        [L.rCanister * 1.06, L.canisterBotY - 0.015 * S],
        [L.rCanister * 1.06, L.canisterBotY + L.canisterH * 0.16],
        [L.rCanister * 0.98, L.canisterBotY + L.canisterH * 0.22],
        [L.rCanister * 0.98, L.canisterBotY + L.canisterH * 0.78],
        [L.rCanister * 1.08, L.canisterBotY + L.canisterH * 0.84],
        [L.rCanister * 1.02, L.canisterTopY],
        [0, L.canisterTopY]
    ], 20);
    const canisterMesh = markNamedPart(makeMesh('beacon_canister_body', canisterGeo, matBody));
    animGroup.add(canisterMesh);
    canisterGeo.dispose();

    const collarTrimGeo = makeLatheProfile([
        [0, L.canisterBotY + L.canisterH * 0.44],
        [L.rCanister * 1.07, L.canisterBotY + L.canisterH * 0.44],
        [L.rCanister * 1.07, L.canisterBotY + L.canisterH * 0.56],
        [0, L.canisterBotY + L.canisterH * 0.56]
    ], 20);
    const collarTrimMesh = markNamedPart(makeMesh('beacon_collar_trim', collarTrimGeo, matTrim));
    animGroup.add(collarTrimMesh);
    collarTrimGeo.dispose();

    const nozzleGeo = makeLatheProfile([
        [0, L.canisterTopY - 0.015 * S],
        [L.rNozzle * 1.15, L.canisterTopY - 0.015 * S],
        [L.rNozzle * 1.05, L.canisterTopY + (L.nozzleTopY - L.canisterTopY) * 0.55],
        [L.rNozzle * 0.88, L.nozzleTopY],
        [0, L.nozzleTopY]
    ], 18);
    const nozzleMesh = markNamedPart(makeMesh('beacon_nozzle_crown', nozzleGeo, matDarkMetal));
    animGroup.add(nozzleMesh);
    nozzleGeo.dispose();

    // 3. Protective Emitter Roll Cage
    const cagePts = [];
    for (let k = 0; k < 16; k++) {
        const a = (k / 16) * Math.PI * 2;
        cagePts.push([Math.cos(a) * L.rCage, L.cageTopY, Math.sin(a) * L.rCage]);
    }
    const cageRingGeo = makeTaperedTube(cagePts, 0.016 * S, 24, 8, { closed: true });
    const cageRingMesh = markNamedPart(makeMesh('beacon_cage_ring', cageRingGeo, matHardware));
    animGroup.add(cageRingMesh);
    cageRingGeo.dispose();

    for (let p = 0; p < 3; p++) {
        const pa = (p / 3) * Math.PI * 2 + Math.PI / 6;
        const post = makeStrutBetween(
            `beacon_cage_post_${p + 1}`,
            [Math.cos(pa) * L.rCanister * 0.88, L.canisterTopY - 0.015 * S, Math.sin(pa) * L.rCanister * 0.88],
            [Math.cos(pa) * L.rCage, L.cageTopY, Math.sin(pa) * L.rCage],
            [0.015 * S, 0.013 * S], matDarkMetal, { embed: 0.016 * S, parent: animGroup }
        );
        if (p === 0) markNamedPart(post);
    }

    // 4. Deployable Stabilizer Outrigger Legs (Structure Knob: finCount)
    const footGeo = makeRoundedBox(L.footW, L.footH, L.footD, 0.012 * S, 2);
    const boltGeo = new THREE.CylinderGeometry(0.016 * S, 0.016 * S, 0.018 * S, 6);
    for (let i = 0; i < finCount; i++) {
        const ang = (i / finCount) * Math.PI * 2 + Math.PI / finCount;
        const ca = Math.cos(ang);
        const sa = Math.sin(ang);

        const foot = makeMesh(`beacon_foot_${i + 1}`, footGeo, matDarkMetal);
        foot.position.set(ca * L.rFootPos, L.backingH + L.footH * 0.5 - 0.006 * S, sa * L.rFootPos);
        foot.rotation.y = -ang + Math.PI * 0.5;
        animGroup.add(foot);

        const bolt = makeMesh(`beacon_foot_bolt_${i + 1}`, boltGeo, matHardware);
        bolt.position.set(ca * (L.rFootPos + 0.022 * S), L.backingH + L.footH + 0.002 * S, sa * (L.rFootPos + 0.022 * S));
        animGroup.add(bolt);

        makeStrutBetween(
            `beacon_leg_upper_${i + 1}`,
            [ca * L.rCanister * 0.78, L.canisterBotY + L.canisterH * 0.55, sa * L.rCanister * 0.78],
            [ca * L.rFootPos, L.backingH + L.footH * 0.55, sa * L.rFootPos],
            [0.024 * S, 0.019 * S], matBody, { embed: 0.018 * S, parent: animGroup }
        );

        makeStrutBetween(
            `beacon_leg_brace_${i + 1}`,
            [ca * L.rHousing * 0.75, L.backingH + L.footH * 0.45, sa * L.rHousing * 0.75],
            [ca * L.rFootPos, L.backingH + L.footH * 0.45, sa * L.rFootPos],
            [0.015 * S, 0.015 * S], matHardware, { embed: 0.016 * S, parent: animGroup }
        );
    }
    footGeo.dispose();
    boltGeo.dispose();

    // 5. Hero Asymmetric Hardware: +X Radio Box & Whip Antenna, -X Safety Pull Ring, -Z Battery Pack
    const radioGeo = makeRecessedPanel(L.radioD, L.radioH, L.radioW, L.radioD * 0.16, L.radioD * 0.24, 0.008 * S, { upAxis: '+x' });
    const radioMesh = markNamedPart(makeMesh('beacon_radio_box', radioGeo, matDarkMetal));
    radioMesh.position.set(L.rCanister + L.radioD * 0.34, L.canisterMidY, 0);
    animGroup.add(radioMesh);
    radioGeo.dispose();

    const antennaGeo = makeTaperedTube([
        [L.rCanister + L.radioD * 0.50, L.canisterMidY + L.radioH * 0.42, -L.radioW * 0.22],
        [L.rCanister + L.radioD * 0.58, L.canisterMidY + L.radioH * 1.45, -L.radioW * 0.28],
        [L.rCanister + L.radioD * 0.74, L.canisterMidY + L.radioH * 2.35, -L.radioW * 0.34]
    ], [0.012 * S, 0.007 * S, 0.005 * S], 10, 6);
    const antennaMesh = markNamedPart(makeMesh('beacon_antenna_mast', antennaGeo, matHardware));
    animGroup.add(antennaMesh);
    antennaGeo.dispose();

    const ringPts = [];
    const rPin = 0.042 * S;
    for (let k = 0; k < 12; k++) {
        const a = (k / 12) * Math.PI * 2;
        ringPts.push([
            -L.rCanister - rPin * 0.85 + Math.cos(a) * rPin,
            L.canisterMidY + 0.03 * S + Math.sin(a) * rPin,
            0
        ]);
    }
    const pullRingGeo = makeTaperedTube(ringPts, 0.009 * S, 16, 6, { closed: true });
    const pullRingMesh = markNamedPart(makeMesh('beacon_pull_ring', pullRingGeo, matTrim));
    animGroup.add(pullRingMesh);
    pullRingGeo.dispose();

    const battGeo = makeRoundedBox(L.battW, L.battH, L.battD, 0.012 * S, 2);
    const battMesh = markNamedPart(makeMesh('beacon_rear_battery', battGeo, matDarkMetal));
    battMesh.position.set(0, L.canisterMidY - 0.02 * S, -(L.rCanister + L.battD * 0.32));
    animGroup.add(battMesh);
    battGeo.dispose();

    const ledGeo = new THREE.CylinderGeometry(0.012 * S, 0.012 * S, 0.016 * S, 8);
    ledGeo.rotateX(Math.PI * 0.5);
    for (let l = 0; l < 2; l++) {
        const led = makeMesh(`beacon_status_led_${l + 1}`, ledGeo, matLensGlass, false);
        led.position.set((l === 0 ? -0.028 : 0.028) * S, L.canisterMidY + 0.035 * S, -(L.rCanister + L.battD * 0.82));
        animGroup.add(led);
    }
    ledGeo.dispose();

    // 6. Rotary Strobe Collar (rotor_pivot)
    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.rotorY, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 36, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const rotorHubGeo = makeLatheProfile([
        [0, -0.035 * S],
        [L.rCanister * 1.12, -0.035 * S],
        [L.rCanister * 1.16, 0],
        [L.rCanister * 1.12, 0.035 * S],
        [0, 0.035 * S]
    ], 18);
    rotorPivot.add(makeMesh('rotor_collar_hub', rotorHubGeo, matHardware));
    rotorHubGeo.dispose();

    const podGeo = makeRoundedBox(0.055 * S, 0.052 * S, 0.072 * S, 0.010 * S, 2);
    const lensGeo = makeRoundedBox(0.026 * S, 0.036 * S, 0.054 * S, 0.006 * S, 2);
    for (let s = 0; s < 2; s++) {
        const sgn = s === 0 ? 1 : -1;
        const pod = makeMesh(`rotor_strobe_pod_${s + 1}`, podGeo, matDarkMetal);
        pod.position.set(sgn * (L.rCanister * 1.18), 0, 0);
        rotorPivot.add(pod);

        const lens = makeMesh(`rotor_strobe_lens_${s + 1}`, lensGeo, matLensGlass, false);
        lens.position.set(sgn * (L.rCanister * 1.28), 0, 0);
        rotorPivot.add(lens);
    }
    podGeo.dispose();
    lensGeo.dispose();

    // 7. Counter-Rotating Ground Target Reticle (ring_outer_pivot) + Perimeter Brackets
    const ringOuterPivot = markNamedPart(mountPivotAtLocal('ring_outer_pivot', animGroup, [0, L.backingH + 0.014 * S, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: L.spinOuterRpm, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const reticleDiscGeo = new THREE.RingGeometry(L.rInner * 0.78, L.rOuter, 32);
    reticleDiscGeo.rotateX(-Math.PI * 0.5);
    const reticleDisc = makeMesh('vfx_ground_reticle_disc', reticleDiscGeo, matReticleMask, false);
    reticleDisc.userData.allowFloat = true;
    ringOuterPivot.add(reticleDisc);
    reticleDiscGeo.dispose();

    const bracketGeo = bakeConvexEdgeHighlight(makeFaceted(makeRoundedBox(0.11 * S, 0.045 * S, 0.048 * S, 0.008 * S, 2)));
    for (let b = 0; b < finCount; b++) {
        const ba = (b / finCount) * Math.PI * 2;
        const br = makeMesh(`vfx_perimeter_bracket_${b + 1}`, bracketGeo, matTrim);
        br.position.set(Math.cos(ba) * L.rOuter * 0.90, 0.06 * S, Math.sin(ba) * L.rOuter * 0.90);
        br.rotation.y = -ba + Math.PI * 0.5;
        br.userData.allowFloat = true;
        ringOuterPivot.add(br);
    }
    bracketGeo.dispose();

    // 8. Sector-Split Scanning Arcs (ring_inner_pivot)
    const ringInnerPivot = markNamedPart(mountPivotAtLocal('ring_inner_pivot', animGroup, [0, L.backingH + 0.14 * S, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: L.spinInnerRpm, spinAxis: 'y', bobAmpMeters: 0.03 * S, bobHz: 0.85 }
    }));
    for (let a = 0; a < 3; a++) {
        const arcGeo = makeShockwaveRingGeo(L.rInner * 0.80, L.rInner * 1.06, 0.11 * S, {
            arcDeg: 96, startDeg: a * 120, waveCount: 3
        });
        const arcMesh = makeMesh(`vfx_scan_arc_${a + 1}`, arcGeo, matScanMask, false);
        arcMesh.userData.allowFloat = true;
        ringInnerPivot.add(arcMesh);
        arcGeo.dispose();
    }

    // 9. Energy Core (core_pivot) — Single glTF-Safe Volumetric Shell Pair
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.coreY, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 24, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const coreGeo = makeFaceted(new THREE.IcosahedronGeometry(L.rCore, 1));
    const corePair = makeVolumetricShellPair('vfx_flare_core', coreGeo, matCoreSolid, matHaloBlend, { coreScale: 0.72 });
    corePair.coreMesh.userData.allowFloat = true;
    corePair.haloMesh.userData.allowFloat = true;
    corePivot.add(corePair.group);
    coreGeo.dispose();

    // 10. Optional Vertical Airstrike Flare Plume (Structure Knob: hasFlarePlume)
    if (hasFlarePlume) {
        const plumeGeo = makeErodedVortexGeo(L.rNozzle * 0.78, L.rInner * 0.62, L.plumeH, {
            radialSeg: 20, heightSeg: 8, twistTurns: 1.35, waistPinch: 0.76
        });
        const plumeMesh = markNamedPart(makeMesh('vfx_flare_plume', plumeGeo, matPlumeMask, false));
        plumeMesh.position.set(0, L.nozzleTopY - 0.02 * S, 0);
        plumeMesh.userData.allowFloat = true;
        ringInnerPivot.add(plumeMesh);
        plumeGeo.dispose();

        const emberGeo = makeFaceted(new THREE.OctahedronGeometry(0.036 * S, 0));
        for (let m = 0; m < 4; m++) {
            const ma = (m / 4) * Math.PI * 2 + 0.4;
            const em = makeMesh(`vfx_ember_mote_${m + 1}`, emberGeo, matCoreSolid, false);
            em.position.set(
                Math.cos(ma) * (0.16 + (m % 2) * 0.08) * S,
                L.nozzleTopY + (0.22 + m * 0.24) * S,
                Math.sin(ma) * (0.16 + (m % 2) * 0.08) * S
            );
            em.rotation.set(0.3, ma, 0.2);
            em.userData.allowFloat = true;
            ringInnerPivot.add(em);
        }
        emberGeo.dispose();
    }

    // 11. Floating Tactical Airstrike Target Chevron (float_pivot)
    const floatPivot = markNamedPart(mountPivotAtLocal('float_pivot', animGroup, [0, L.chevronY, 0], {
        role: 'vfx_bobber', kind: 'prismatic_slide', axes: ['y'], limitsMeters: { y: [-0.08, 0.08] },
        idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0.06 * S, bobHz: 1.0 }
    }));

    const chevOuterPts = [
        [0, -L.chevH * 0.56],
        [L.chevW * 0.50, L.chevH * 0.34],
        [L.chevW * 0.30, L.chevH * 0.54],
        [0, L.chevH * 0.12],
        [-L.chevW * 0.30, L.chevH * 0.54],
        [-L.chevW * 0.50, L.chevH * 0.34]
    ];
    const chevBezelGeo = makeBeveledExtrude(chevOuterPts, L.chevD, 0.008 * S, { axis: 'z', bevelSegments: 2 });
    const chevBezel = markNamedPart(makeMesh('vfx_chevron_bezel', chevBezelGeo, matDarkMetal));
    chevBezel.userData.allowFloat = true;
    floatPivot.add(chevBezel);
    chevBezelGeo.dispose();

    const chevInnerPts = [
        [0, -L.chevH * 0.42],
        [L.chevW * 0.36, L.chevH * 0.28],
        [L.chevW * 0.24, L.chevH * 0.40],
        [0, L.chevH * 0.02],
        [-L.chevW * 0.24, L.chevH * 0.40],
        [-L.chevW * 0.36, L.chevH * 0.28]
    ];
    const chevCoreGeo = makeBeveledExtrude(chevInnerPts, L.chevD + 0.014 * S, 0.005 * S, { axis: 'z', bevelSegments: 2 });
    const chevCore = makeMesh('vfx_chevron_core', chevCoreGeo, matCoreSolid, false);
    chevCore.userData.allowFloat = true;
    floatPivot.add(chevCore);
    chevCoreGeo.dispose();

    const wingGeo = bakeConvexEdgeHighlight(makeFaceted(makeRoundedBox(0.065 * S, 0.028 * S, 0.028 * S, 0.005 * S, 2)));
    for (let w = 0; w < 2; w++) {
        const ws = w === 0 ? 1 : -1;
        const wing = makeMesh(`vfx_chevron_wing_${w + 1}`, wingGeo, matTrim);
        wing.position.set(ws * (L.chevW * 0.62), L.chevH * 0.16, 0);
        wing.userData.allowFloat = true;
        floatPivot.add(wing);
    }
    wingGeo.dispose();

    // 12. Sockets & Analytical Colliders
    addSocket('vfx_origin', animGroup, [0, L.coreY, 0], [0, 0, 0], { accepts: ['vfx_status', 'vfx_muzzle'] });
    addAutoCollider(animGroup, { name: 'col_beacon_bounds', type: 'box', parentNode: animGroup, layer: 'prop' });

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