// Asset: energy_barrier_wall | Pack: boundary_fence | OpenPoly3D V1.0 Recipe
// 2.0m grid-locked modular sci-fi energy barrier wall with dual emitter pylons, core_pivot, and pulsing field.
export const meta = {
    id: 'energy_barrier_wall',
    name: 'Energy Barrier Wall',
    pack: 'boundary_fence',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'energy_shield', 'tiling_barrier', 'perimeter_defense'],
    sceneTags: ['scifi', 'barrier', 'wall', 'energy', 'shield', 'modular', 'security', 'cyberpunk'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'aegis_slate', options: ['aegis_slate', 'hazard_amber', 'crimson_lockdown'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 3.0, min: 2.4, max: 3.4, step: 0.2 },
        topEmitterBridge: { type: 'boolean', group: 'structure', default: true },
        hasSecurityConsole: { type: 'boolean', group: 'structure', default: true },
        barrierPower: { type: 'number', group: 'state', default: 1.0, min: 0.0, max: 1.0, step: 0.25 },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Aegis Energy Barrier',
            values: { colorway: 'aegis_slate', accentColor: '', wallHeight: 3.0, topEmitterBridge: true, hasSecurityConsole: true, barrierPower: 1.0, nightMode: false }
        },
        compact_min: {
            label: 'Low Open-Top Barrier',
            values: { colorway: 'aegis_slate', accentColor: '', wallHeight: 2.4, topEmitterBridge: false, hasSecurityConsole: false, barrierPower: 1.0, nightMode: false }
        },
        grand_max: {
            label: 'Tall Lockdown Wall',
            values: { colorway: 'crimson_lockdown', accentColor: '', wallHeight: 3.4, topEmitterBridge: true, hasSecurityConsole: true, barrierPower: 1.0, nightMode: false }
        },
        night_or_state: {
            label: 'Night Pulse Containment',
            values: { colorway: 'aegis_slate', accentColor: '#00E5FF', wallHeight: 2.8, topEmitterBridge: true, hasSecurityConsole: false, barrierPower: 1.0, nightMode: true }
        },
        alt_silhouette: {
            label: 'Hazard Open-Pylon Half-Field',
            values: { colorway: 'hazard_amber', accentColor: '#FF9E2C', wallHeight: 3.2, topEmitterBridge: false, hasSecurityConsole: true, barrierPower: 0.5, nightMode: false }
        }
    },
    relatedAssets: ['scifi_security_gate', 'plasma_turret_post', 'cyber_control_terminal', 'modular_corridor_floor'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
        makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
        makeVfxAlphaGradient, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, registerMaterialEffect, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['aegis_slate', 'hazard_amber', 'crimson_lockdown'], 'aegis_slate');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 2.4, 3.4, 3.0);
    const topEmitterBridge = options.topEmitterBridge !== undefined ? Boolean(options.topEmitterBridge) : true;
    const hasSecurityConsole = options.hasSecurityConsole !== undefined ? Boolean(options.hasSecurityConsole) : true;
    const barrierPower = clamp(options.barrierPower, 0.0, 1.0, 1.0);
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, wallHeight, topEmitterBridge, hasSecurityConsole, barrierPower, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        aegis_slate: {
            armor: '#5A6573', plinth: '#454D57', trim: '#2E343D', steel: '#B4C0CC',
            energy: '#00E5FF', stripe: '#E8B838', stripeBg: '#252A30'
        },
        hazard_amber: {
            armor: '#6C665B', plinth: '#4B4740', trim: '#2E2C28', steel: '#BCC2C8',
            energy: '#FF9E2C', stripe: '#F2B705', stripeBg: '#24221F'
        },
        crimson_lockdown: {
            armor: '#4A4E59', plinth: '#363942', trim: '#252830', steel: '#AAB4C0',
            energy: '#FF3B6B', stripe: '#E0405A', stripeBg: '#202228'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.aegis_slate;
    const energyHex = resolveHex(accentColor, pal.energy);

    const smoothVal = clamp(roleProfile.smoothness, 2.2, 2.65, 2.45);
    const plinthH = 0.44;
    const bridgeH = 0.26;
    const capH = 0.14;
    const pylonW = 0.34;
    const fieldW = 2.0 - pylonW * 2;
    const pylonBodyTopY = topEmitterBridge ? (wallHeight - bridgeH) : (wallHeight - capH);
    const fieldMaxH = Math.max(1.2, pylonBodyTopY - plinthH - 0.10);

    const L = strictLayout({
        wallW: 2.0,
        wallH: wallHeight,
        plinthH,
        plinthD: 0.44,
        pylonW,
        pylonD: 0.36,
        pylonX: 1.0 - pylonW * 0.5,
        pylonBodyTopY,
        pylonBodyH: pylonBodyTopY - plinthH,
        bridgeH,
        bridgeD: 0.30,
        capH,
        fieldW,
        fieldMaxH,
        activeFieldH: fieldMaxH * barrierPower,
        rCore: 0.068,
        rCap: 0.056,
        rNozzle: 0.036,
        rBolt: 0.014,
        rConduit: 0.018,
        rBeacon: 0.032
    });

    const matPlinth = makeMat('mat_barrier_plinth', 'stone_mineral', {
        color: pal.plinth, roughness: 0.86, metalness: 0.04,
        weathering: roleProfile.weatheringPreset, aoYRange: [0, L.wallH]
    });
    const matArmor = makeMat('mat_barrier_armor', 'primary_surface', {
        color: pal.armor, roughness: 0.68, metalness: 0.10,
        microTexture: true, microKind: 'panel_lines', weathering: roleProfile.weatheringPreset,
        aoYRange: [0, L.wallH]
    });
    const matTrim = makeMat('mat_barrier_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.46, metalness: 0.32, hdrMetalness: 0.64,
        aoYRange: [0, L.wallH]
    });
    const matSteel = makeMat('mat_barrier_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
    });
    const matCore = makeMat('mat_barrier_core', 'emissive_core', {
        color: energyHex, roughness: 0.12, metalness: 0.06,
        emissive: energyHex,
        emissiveIntensity: nightMode ? (0.45 + 1.15 * barrierPower) : (0.18 + 0.38 * barrierPower),
        dayEmissive: energyHex, dayEmissiveIntensity: 0.18 + 0.38 * barrierPower,
        nightEmissive: energyHex, nightEmissiveIntensity: 0.45 + 1.15 * barrierPower,
        nightUseAccent: true
    });

    const fieldTex = makeVfxAlphaGradient('arcane_glyph_band', {
        size: 256, wrap: 'repeat', steps: 5, seed: 73,
        colorRamp: [energyHex, '#FFFFFF', energyHex, energyHex]
    });
    const matField = makeMat('mat_barrier_field', 'glass_clear', {
        color: energyHex, map: fieldTex, roughness: 0.10, metalness: 0.10,
        transparent: true, opacity: nightMode ? 0.56 : 0.42,
        depthWrite: false, side: THREE.DoubleSide,
        emissive: energyHex, emissiveIntensity: nightMode ? 0.72 : 0.28,
        dayEmissive: energyHex, dayEmissiveIntensity: 0.28,
        nightEmissive: energyHex, nightEmissiveIntensity: 0.72,
        nightUseAccent: true
    });
    registerMaterialEffect(matField, {
        scrollUV: [0.0, 0.24], pulseHz: 1.4, pulseAmpRange: [0.55, 1.0]
    });

    const matHazardDecal = makeCanvasDecal('mat_barrier_hazard_decal', (ctx, w, h) => {
        ctx.fillStyle = pal.stripeBg;
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = pal.stripe;
        const stripeW = 36;
        for (let x = -h; x < w + h; x += stripeW * 2) {
            ctx.beginPath();
            ctx.moveTo(x, h);
            ctx.lineTo(x + stripeW, h);
            ctx.lineTo(x + stripeW + h * 0.75, 0);
            ctx.lineTo(x + h * 0.75, 0);
            ctx.closePath();
            ctx.fill();
        }
        ctx.fillStyle = pal.stripeBg;
        ctx.fillRect(w * 0.30, h * 0.16, w * 0.40, h * 0.68);
        ctx.strokeStyle = pal.stripe;
        ctx.lineWidth = 4;
        ctx.strokeRect(w * 0.30, h * 0.16, w * 0.40, h * 0.68);
        ctx.fillStyle = '#EEF5FB';
        ctx.font = 'bold 28px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('HIGH VOLTAGE', w * 0.5, h * 0.52, w * 0.36);
    }, { width: 512, height: 96, roughness: 0.52, metalness: 0.08, transparent: false });

    const matScreenDecal = makeCanvasDecal('mat_barrier_screen_decal', (ctx, w, h) => {
        ctx.fillStyle = '#0F1822';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = energyHex;
        ctx.lineWidth = 6;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = energyHex;
        ctx.font = 'bold 26px monospace';
        ctx.textAlign = 'center';
        ctx.fillText('SHIELD GRID', w * 0.5, 56, w - 36);
        ctx.fillStyle = '#D8F6FF';
        ctx.font = 'bold 34px monospace';
        const pct = `${Math.round(barrierPower * 100)}%`;
        ctx.fillText(pct, w * 0.5, 118, w - 36);
        const barW = w - 64;
        ctx.fillStyle = '#1C2C3A';
        ctx.fillRect(32, 150, barW, 24);
        ctx.fillStyle = energyHex;
        ctx.fillRect(32, 150, barW * barrierPower, 24);
        ctx.fillStyle = '#9BB8C9';
        ctx.font = 'bold 18px monospace';
        ctx.fillText(barrierPower > 0.05 ? 'STATUS: ARMED' : 'STATUS: STANDBY', w * 0.5, 212, w - 36);
    }, {
        width: 256, height: 256, roughness: 0.18, metalness: 0.05, transparent: false,
        emissive: energyHex, emissiveIntensity: nightMode ? 0.65 : 0.25,
        dayEmissive: energyHex, dayEmissiveIntensity: 0.25,
        nightEmissive: energyHex, nightEmissiveIntensity: 0.65, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.aegis_slate;
        const eHex = rHex(applied.accentColor, p.energy);
        const pwr = clamp(applied.barrierPower, 0.0, 1.0, 1.0);
        if (matByName.mat_barrier_plinth) matByName.mat_barrier_plinth.color.set(p.plinth);
        if (matByName.mat_barrier_armor) matByName.mat_barrier_armor.color.set(p.armor);
        if (matByName.mat_barrier_trim) matByName.mat_barrier_trim.color.set(p.trim);
        if (matByName.mat_barrier_steel) matByName.mat_barrier_steel.color.set(p.steel);
        if (matByName.mat_barrier_core) {
            matByName.mat_barrier_core.color.set(eHex);
            setDayEmissive(matByName.mat_barrier_core, eHex, 0.18 + 0.38 * pwr);
            setNightEmissive(matByName.mat_barrier_core, eHex, 0.45 + 1.15 * pwr);
        }
        if (matByName.mat_barrier_field) {
            matByName.mat_barrier_field.color.set(eHex);
            setDayEmissive(matByName.mat_barrier_field, eHex, 0.28);
            setNightEmissive(matByName.mat_barrier_field, eHex, 0.72);
        }
        if (matByName.mat_barrier_screen_decal) {
            setDayEmissive(matByName.mat_barrier_screen_decal, eHex, 0.25);
            setNightEmissive(matByName.mat_barrier_screen_decal, eHex, 0.65);
        }
    });

    // 1. Base Plinth (Strict 2.000m flat X mating faces)
    const plinthGeo = makeRoundedBox(L.wallW, L.plinthH, L.plinthD, 0.016, {
        segments: 1, smoothness: smoothVal, flatAxes: ['x']
    });
    const plinthMain = markNamedPart(makeMesh('barrier_base_plinth', plinthGeo, matPlinth));
    plinthMain.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinthMain);
    plinthGeo.dispose();

    const kickGeo = bakeConvexEdgeHighlight(makeRoundedBox(1.88, 0.11, 0.028, 0.008, 1, smoothVal));
    for (const sgn of [-1, 1]) {
        const faceTag = sgn > 0 ? 'front' : 'back';
        const kick = markNamedPart(makeMesh(`base_kickplate_${faceTag}`, kickGeo, matTrim));
        kick.position.set(0, 0.16, sgn * (L.plinthD * 0.5 + 0.006));
        animGroup.add(kick);
        mountSurfaceDecal(`plinth_hazard_decal_${faceTag}`, kick, matHazardDecal, [1.18, 0.074], {
            face: sgn > 0 ? '+z' : '-z', shape: 'rect', surfaceOffset: 0.0045, conformToSurface: 'auto'
        });
    }
    kickGeo.dispose();

    const trenchGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.fieldW - 0.04, 0.06, 0.18, 0.010, 1, smoothVal));
    const emitterTrench = markNamedPart(makeMesh('floor_emitter_trench', trenchGeo, matTrim));
    emitterTrench.position.set(0, L.plinthH + 0.02, 0);
    animGroup.add(emitterTrench);
    trenchGeo.dispose();

    // 2. Central Energy Core (core_pivot)
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.plinthH + 0.07, 0], {
        role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0.0, bobHz: 0.0 }
    }));
    const coreCradleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.28, 0.10, 0.24, 0.014, 1, smoothVal));
    const coreCradle = markNamedPart(makeMesh('energy_core_cradle', coreCradleGeo, matSteel));
    coreCradle.position.set(0, L.plinthH + 0.04, 0);
    animGroup.add(coreCradle);
    coreCradleGeo.dispose();

    const coreCrystalGeo = makeFaceted(new THREE.OctahedronGeometry(L.rCore, 0));
    const coreCrystal = markNamedPart(makeMesh('energy_core_crystal', coreCrystalGeo, matCore, false));
    coreCrystal.scale.set(1.25, 0.72, 0.85);
    corePivot.add(coreCrystal);
    coreCrystalGeo.dispose();

    const coreRingGeo = new THREE.TorusGeometry(L.rCore * 1.28, 0.012, 6, 14);
    const coreRing = makeMesh('energy_core_ring', coreRingGeo, matSteel);
    coreRing.rotation.x = Math.PI * 0.5;
    corePivot.add(coreRing);
    coreRingGeo.dispose();

    // 3. Left & Right Armored Emitter Pylons
    const pylonGeo = makeRoundedBox(L.pylonW, L.pylonBodyH, L.pylonD, 0.016, {
        segments: 1, smoothness: smoothVal, flatAxes: ['x']
    });
    const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pylonW - 0.024, 0.10, L.pylonD + 0.044, 0.012, 1, smoothVal));
    const recessFrontGeo = makeRecessedPanel(L.pylonW - 0.08, Math.min(1.18, L.pylonBodyH * 0.54), 0.044, 0.036, 0.024, 0.008, { upAxis: '+z' });
    const recessBackGeo = makeRecessedPanel(L.pylonW - 0.08, Math.min(1.18, L.pylonBodyH * 0.54), 0.044, 0.036, 0.024, 0.008, { upAxis: '-z' });
    const nozzleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.085, 0.14, 0.13, 0.012, 1, smoothVal));
    const lensGeo = new THREE.CylinderGeometry(L.rNozzle, L.rNozzle * 0.82, 0.036, 8);
    const boltGeo = new THREE.CylinderGeometry(L.rBolt, L.rBolt, 0.020, 6);
    const capGeo = makeLatheProfile([
        [0, 0], [L.rCap, 0], [L.rCap, 0.04], [L.rCap * 0.92, 0.06],
        [L.rCap * 0.92, 0.34], [L.rCap, 0.36], [L.rCap * 0.84, 0.42], [0, 0.42]
    ], 10);

    const emitterFracY = [0.22, 0.52, 0.82];
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const px = sgn * L.pylonX;
        const innerX = sgn * (L.fieldW * 0.5);

        const pylon = markNamedPart(makeMesh(`emitter_pylon_${tag}`, pylonGeo, matArmor));
        pylon.position.set(px, L.plinthH + L.pylonBodyH * 0.5, 0);
        animGroup.add(pylon);

        const baseCollar = makeMesh(`pylon_base_collar_${tag}`, collarGeo, matTrim);
        baseCollar.position.set(px - sgn * 0.012, L.plinthH + 0.035, 0);
        animGroup.add(baseCollar);

        const panelY = L.plinthH + L.pylonBodyH * 0.52;
        const pFront = makeMesh(`pylon_panel_front_${tag}`, recessFrontGeo, matTrim);
        pFront.position.set(px - sgn * 0.008, panelY, L.pylonD * 0.5 + 0.014);
        const pBack = makeMesh(`pylon_panel_back_${tag}`, recessBackGeo, matTrim);
        pBack.position.set(px - sgn * 0.008, panelY, -(L.pylonD * 0.5 + 0.014));
        animGroup.add(pFront, pBack);

        // Inner emitter nozzles + glowing projector lenses
        for (let i = 0; i < emitterFracY.length; i++) {
            const ey = L.plinthH + 0.10 + L.fieldMaxH * emitterFracY[i];
            const noz = makeMesh(`emitter_nozzle_${tag}_${i + 1}`, nozzleGeo, matSteel);
            noz.position.set(innerX - sgn * 0.022, ey, 0);
            const lens = makeMesh(`emitter_lens_${tag}_${i + 1}`, lensGeo, matCore, false);
            lens.rotation.z = sgn * Math.PI * 0.5;
            lens.position.set(innerX - sgn * 0.056, ey, 0);
            animGroup.add(noz, lens);
        }

        // Back-3/4 capacitor canister + diagonal support strut
        const canister = markNamedPart(makeMesh(`back_capacitor_${tag}`, capGeo, matSteel));
        canister.position.set(px - sgn * 0.02, L.plinthH - 0.01, -(L.pylonD * 0.5 + 0.042));
        animGroup.add(canister);

        makeStrutBetween(
            `back_support_strut_${tag}`,
            [px - sgn * 0.03, L.plinthH + 0.54, -(L.pylonD * 0.5 - 0.02)],
            [px - sgn * 0.03, L.plinthH * 0.52, -(L.plinthD * 0.5 - 0.03)],
            [0.022, 0.026], matTrim, { embed: 0.02, radialSeg: 8, parent: animGroup }
        );

        // Chunky rivets on collar
        for (const zSgn of [-1, 1]) {
            for (const dx of [-0.08, 0.08]) {
                const bolt = makeMesh(`collar_rivet_${tag}_${zSgn > 0 ? 'f' : 'b'}_${dx > 0 ? '1' : '2'}`, boltGeo, matSteel);
                bolt.rotation.x = Math.PI * 0.5;
                bolt.position.set(px - sgn * 0.012 + dx, L.plinthH + 0.035, zSgn * (L.pylonD * 0.5 + 0.024));
                animGroup.add(bolt);
            }
        }

        // Open-top pylon cap & antenna finial when overhead bridge is disabled
        if (!topEmitterBridge) {
            const pCapGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
                [-L.pylonW * 0.46, 0], [L.pylonW * 0.46, 0],
                [L.pylonW * 0.34, L.capH], [-L.pylonW * 0.34, L.capH]
            ], L.pylonD + 0.024, 0.012, { axis: 'z', cornerRadius: 0.010 }));
            const pCap = markNamedPart(makeMesh(`pylon_cap_${tag}`, pCapGeo, matTrim));
            pCap.position.set(px - sgn * 0.008, L.pylonBodyTopY - 0.01, 0);
            animGroup.add(pCap);
            pCapGeo.dispose();

            const beaconGeo = new THREE.CylinderGeometry(L.rBeacon * 0.72, L.rBeacon, 0.075, 8);
            const beacon = makeMesh(`pylon_beacon_${tag}`, beaconGeo, matCore, false);
            beacon.position.set(px - sgn * 0.02, L.wallH + 0.015, 0);
            animGroup.add(beacon);
            beaconGeo.dispose();
        }
    }
    pylonGeo.dispose();
    collarGeo.dispose();
    recessFrontGeo.dispose();
    recessBackGeo.dispose();
    nozzleGeo.dispose();
    lensGeo.dispose();
    boltGeo.dispose();
    capGeo.dispose();

    // 4. Optional Overhead Emitter Bridge (topEmitterBridge)
    if (topEmitterBridge) {
        const bridgeGeo = makeRoundedBox(L.wallW, L.bridgeH, L.bridgeD, 0.014, {
            segments: 1, smoothness: smoothVal, flatAxes: ['x']
        });
        const bridge = markNamedPart(makeMesh('top_emitter_bridge', bridgeGeo, matTrim));
        bridge.position.set(0, L.wallH - L.bridgeH * 0.5, 0);
        animGroup.add(bridge);
        bridgeGeo.dispose();

        const crownGeo = bakeConvexEdgeHighlight(makeRoundedBox(1.92, 0.068, L.bridgeD - 0.08, 0.010, 1, smoothVal));
        const crown = makeMesh('bridge_crown_rail', crownGeo, matArmor);
        crown.position.set(0, L.wallH - 0.014, 0);
        animGroup.add(crown);
        crownGeo.dispose();

        const downLensGeo = makeRoundedBox(L.fieldW - 0.14, 0.034, 0.068, 0.006, 1, smoothVal);
        const downLens = makeMesh('bridge_emitter_strip', downLensGeo, matCore, false);
        downLens.position.set(0, L.pylonBodyTopY - 0.008, 0);
        animGroup.add(downLens);
        downLensGeo.dispose();

        const beaconPodGeo = new THREE.CylinderGeometry(L.rBeacon, L.rBeacon * 1.15, 0.065, 8);
        for (const sgn of [-1, 1]) {
            const pod = makeMesh(`bridge_beacon_${sgn > 0 ? 'l' : 'r'}`, beaconPodGeo, matCore, false);
            pod.position.set(sgn * 0.72, L.wallH + 0.042, 0);
            animGroup.add(pod);
        }
        beaconPodGeo.dispose();
    }

    // 5. Optional Asymmetric Security Console (hasSecurityConsole)
    if (hasSecurityConsole) {
        const cx = -L.pylonX + 0.01;
        const cy = Math.min(1.34, L.plinthH + L.pylonBodyH * 0.48);
        const cz = L.pylonD * 0.5 + 0.056;
        const consoleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.22, 0.30, 0.078, 0.012, 1, smoothVal));
        const consoleBody = markNamedPart(makeMesh('security_console_housing', consoleGeo, matTrim));
        consoleBody.position.set(cx, cy, cz);
        animGroup.add(consoleBody);
        consoleGeo.dispose();

        mountSurfaceDecal('console_screen_decal', consoleBody, matScreenDecal, [0.16, 0.21], {
            face: '+z', shape: 'rect', surfaceOffset: 0.0045, conformToSurface: 'auto'
        });

        const conduitGeo = makeTaperedTube([
            [cx, cy - 0.13, cz - 0.01],
            [cx, cy - 0.24, cz + 0.015],
            [cx, L.plinthH + 0.08, cz + 0.015],
            [cx, L.plinthH - 0.02, L.plinthD * 0.5 - 0.03]
        ], L.rConduit, 12, 8);
        const conduit = makeMesh('console_power_conduit', conduitGeo, matSteel);
        animGroup.add(conduit);
        conduitGeo.dispose();
    }

    // 6. Energy Barrier Field & Horizontal Plasma Beams (barrier_field_pivot)
    const barrierPivot = markNamedPart(mountPivotAtLocal('barrier_field_pivot', animGroup, [0, L.plinthH + 0.05, 0], {
        role: 'barrier_field', kind: 'prismatic_slide', axes: ['y'],
        limitsMeters: { y: [-L.fieldMaxH, 0] }, defaultOpenRatio: 1.0 - barrierPower
    }));
    const barrierOff = makeOffsetGroup(barrierPivot, 'barrier_power_offset', { rot: [0, 0, 0], pos: [0, 0, 0] });

    if (barrierPower > 0.02) {
        const fieldGeo = new THREE.PlaneGeometry(L.fieldW + 0.02, L.activeFieldH, 4, 6);
        const fieldMesh = markNamedPart(makeMesh('energy_barrier_field', fieldGeo, matField, false));
        fieldMesh.receiveShadow = false;
        fieldMesh.position.set(0, L.activeFieldH * 0.5, 0);
        barrierOff.add(fieldMesh);
        fieldGeo.dispose();

        const beamGeo = new THREE.CylinderGeometry(0.012, 0.012, L.fieldW + 0.04, 6);
        beamGeo.rotateZ(Math.PI * 0.5);
        for (let i = 0; i < emitterFracY.length; i++) {
            const beamY = L.fieldMaxH * emitterFracY[i];
            if (beamY <= L.activeFieldH + 0.02) {
                const beam = makeMesh(`energy_beam_bar_${i + 1}`, beamGeo, matCore, false);
                beam.position.set(0, beamY, 0);
                barrierOff.add(beam);
            }
        }
        beamGeo.dispose();
    }

    // 7. Standard Modular 2m Sockets & Colliders
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('vfx_emitter', corePivot, [0, 0.05, 0], [0, 0, 0], { accepts: ['vfx_status'] });

    addAutoCollider(animGroup, { name: 'col_barrier_main', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(plinthMain, { name: 'col_plinth_base', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}