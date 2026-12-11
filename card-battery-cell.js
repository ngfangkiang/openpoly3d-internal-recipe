// Asset: card_battery_cell | Pack: powerup_pickup_pack | OpenPoly3D V1.0 Recipe
// Sci-fi card-format energy battery cell pickup with segmented plasma core, gold contact strip, rear heatsink, and modular armor frame.
// Rig: handheld_showcase | Pivot: bottom-center | Align: auto-bottom

export const meta = {
    id: 'card_battery_cell',
    name: 'Card Battery Cell',
    pack: 'powerup_pickup_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.28, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'energy_cell_consumable'],
    sceneTags: ['battery', 'power_cell', 'card', 'energy', 'scifi', 'loot', 'pickup', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        tier: { type: 'select', group: 'style', default: 'overcharge', options: ['standard', 'overcharge', 'quantum'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        chargeLevel: { type: 'number', group: 'proportion', default: 0.80, min: 0.25, max: 1.0, step: 0.15 },
        bodyHeight: { type: 'number', group: 'proportion', default: 0.38, min: 0.32, max: 0.48, step: 0.02 },
        hasArmorFrame: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Overcharge Cell',
            values: { tier: 'overcharge', accentColor: '', chargeLevel: 0.80, bodyHeight: 0.38, hasArmorFrame: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Slim Micro Cell',
            values: { tier: 'standard', accentColor: '', chargeLevel: 0.40, bodyHeight: 0.32, hasArmorFrame: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Heavy Mega Cell',
            values: { tier: 'quantum', accentColor: '', chargeLevel: 1.0, bodyHeight: 0.46, hasArmorFrame: true, nightMode: false, scale: 1.20 }
        },
        night_or_state: {
            label: 'Luminous Pulse Cell',
            values: { tier: 'overcharge', accentColor: '#00E5FF', chargeLevel: 0.85, bodyHeight: 0.40, hasArmorFrame: true, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Bare Field Cell',
            values: { tier: 'standard', accentColor: '#FF9E2C', chargeLevel: 0.55, bodyHeight: 0.36, hasArmorFrame: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['tactical_med_stim_pack', 'plasma_ammo_cartridge', 'cyber_keycard_module', 'portable_charge_dock'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeRecessedPanel,
        makeLatheProfile, makeCanvasDecal, mountSurfaceDecal, mountPivotAtLocal,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const tier = pick(options.tier, ['standard', 'overcharge', 'quantum'], 'overcharge');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const chargeLevel = clamp(options.chargeLevel, 0.25, 1.0, 0.80);
    const bodyHeight = clamp(options.bodyHeight, 0.32, 0.48, 0.38);
    const hasArmorFrame = options.hasArmorFrame !== undefined ? Boolean(options.hasArmorFrame) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ tier, accentColor, chargeLevel, bodyHeight, hasArmorFrame, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: 'loot_pickup',
        sceneTags: meta.sceneTags,
        hostRoleTrack: 'scifi_trooper',
        rarity: tier === 'quantum' ? 'legendary' : (tier === 'overcharge' ? 'epic' : 'rare')
    });

    const PALETTES = {
        standard: { chassis: '#4E5866', rubber: '#2B3038', metal: '#B4C0CC', contact: '#D4A24C', core: '#FF9E2C', label: 'STD-38' },
        overcharge: { chassis: '#2E5FA8', rubber: '#262C36', metal: '#C0CCD8', contact: '#E0B24C', core: '#00E5FF', label: 'OVR-72' },
        quantum: { chassis: '#3A3E4E', rubber: '#22242E', metal: '#C8D0DC', contact: '#E8BC52', core: '#FF3B6B', label: 'QNT-99' }
    };
    const pal = PALETTES[tier] || PALETTES.overcharge;
    const coreHex = resolveHex(accentColor, pal.core);

    const L = strictLayout({
        S,
        cardW: 0.26 * S,
        halfW: 0.13 * S,
        cardH: bodyHeight * S,
        cardD: 0.056 * S,
        chamferSize: 0.056 * S,
        bayW: 0.176 * S,
        bayH: bodyHeight * 0.43 * S,
        bayD: 0.022 * S,
        bayX: -0.008 * S,
        bayCenterY: bodyHeight * 0.56 * S,
        backBayH: bodyHeight * 0.36 * S,
        backBayCenterY: bodyHeight * 0.62 * S,
        rLed: 0.011 * S,
        rScrew: 0.008 * S
    });

    const matChassis = makeMat('mat_cell_chassis', 'primary_surface', {
        color: pal.chassis, roughness: 0.44, metalness: 0.16, hdrMetalness: 0.34,
        microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
    });
    const matRubber = makeMat('mat_cell_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.84, metalness: 0.02, microKind: 'rubber'
    });
    const matMetal = makeMat('mat_cell_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88
    });
    const matContacts = makeMat('mat_cell_contacts', 'metal_hardware', {
        color: pal.contact, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
    });
    const matGlass = makeMat('mat_cell_glass', 'glass_clear', {
        color: '#D4F2FF', roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.34, side: THREE.FrontSide, depthWrite: false
    });
    const matCore = makeMat('mat_cell_core', 'emissive_core', {
        color: coreHex, roughness: 0.16, metalness: 0.06,
        emissive: coreHex, emissiveIntensity: nightMode ? 1.55 : 0.45,
        dayEmissive: coreHex, dayEmissiveIntensity: 0.45,
        nightEmissive: coreHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });
    const matCoreDim = makeMat('mat_cell_core_dim', 'secondary_trim', {
        color: '#202630', roughness: 0.34, metalness: 0.18
    });

    const chargePct = Math.round(chargeLevel * 100);
    const matFrontDecal = makeCanvasDecal('mat_cell_front_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#181E28';
        ctx.fillRect(10, 10, w - 20, h - 20);
        ctx.strokeStyle = coreHex;
        ctx.lineWidth = 8;
        ctx.strokeRect(14, 14, w - 28, h - 28);
        ctx.fillStyle = coreHex;
        ctx.fillRect(28, 30, 12, h - 60);
        ctx.fillStyle = '#EEF5FB';
        ctx.font = 'bold 54px monospace';
        ctx.fillText(`CELL ${pal.label}`, 58, 92, w - 160);
        ctx.fillStyle = '#9FB3C8';
        ctx.font = 'bold 34px monospace';
        ctx.fillText(`3.85V · CHG ${chargePct}%`, 58, 152, w - 160);
        ctx.fillStyle = '#D4A24C';
        ctx.font = 'bold 56px sans-serif';
        ctx.fillText('+', w - 82, 92, 60);
        ctx.fillStyle = '#7A8A9E';
        ctx.fillText('-', w - 78, 158, 60);
        for (let i = 0; i < 6; i++) {
            ctx.fillStyle = i % 2 === 0 ? '#D4A24C' : '#262C36';
            ctx.fillRect(58 + i * 54, h - 54, 38, 16);
        }
    }, {
        width: 512, height: 256, roughness: 0.42, metalness: 0.08, transparent: true,
        dayEmissive: '#000000', dayEmissiveIntensity: 0,
        nightEmissive: coreHex, nightEmissiveIntensity: 0.22
    });

    const matBackDecal = makeCanvasDecal('mat_cell_back_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#1A202A';
        ctx.fillRect(12, 12, w - 24, h - 24);
        ctx.strokeStyle = '#6E7C8E';
        ctx.lineWidth = 6;
        ctx.strokeRect(18, 18, w - 36, h - 36);
        ctx.fillStyle = '#DCE6F2';
        ctx.font = 'bold 36px monospace';
        ctx.fillText('SOLID-STATE POWER CELL', 38, 72, w - 76);
        ctx.fillStyle = '#8FA0B4';
        ctx.font = '26px monospace';
        ctx.fillText('DO NOT PUNCTURE · ISO-88', 38, 114, w - 76);
        for (let i = 0; i < 18; i++) {
            const bw = (i % 3 === 0) ? 14 : 7;
            ctx.fillStyle = '#DCE6F2';
            ctx.fillRect(38 + i * 22, 140, bw, 68);
        }
    }, { width: 512, height: 256, roughness: 0.56, metalness: 0.04, transparent: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.tier] || PALETTES.overcharge;
        const g = rHex(applied.accentColor, p.core);
        if (matByName.mat_cell_chassis) matByName.mat_cell_chassis.color.set(p.chassis);
        if (matByName.mat_cell_rubber) matByName.mat_cell_rubber.color.set(p.rubber);
        if (matByName.mat_cell_metal) matByName.mat_cell_metal.color.set(p.metal);
        if (matByName.mat_cell_contacts) matByName.mat_cell_contacts.color.set(p.contact);
        if (matByName.mat_cell_core) {
            matByName.mat_cell_core.color.set(g);
            setDayEmissive(matByName.mat_cell_core, g, 0.45);
            setNightEmissive(matByName.mat_cell_core, g, 1.55);
        }
        if (matByName.mat_cell_front_decal) {
            setNightEmissive(matByName.mat_cell_front_decal, g, 0.22);
        }
    });

    const cardPts = [
        [-L.halfW, 0],
        [L.halfW, 0],
        [L.halfW, L.cardH - L.chamferSize],
        [L.halfW - L.chamferSize, L.cardH],
        [-L.halfW, L.cardH]
    ];
    const chassisGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cardPts, L.cardD, 0.006 * S, {
        axis: 'z', cornerRadius: 0.014 * S, cornerSegments: 3, bevelSegments: 2
    }));
    chassisGeo.computeBoundingBox();
    const cbb = chassisGeo.boundingBox;
    const frontZ = cbb.max.z;
    const backZ = cbb.min.z;
    const topY = cbb.max.y;
    const chassisMesh = markNamedPart(makeMesh('card_chassis', chassisGeo, matChassis));
    animGroup.add(chassisMesh);
    chassisGeo.dispose();

    const frontBayGeo = bakeConvexEdgeHighlight(makeRecessedPanel(
        L.bayW, L.bayH, L.bayD, 0.012 * S, 0.014 * S, 0.003 * S, { face: '+z' }
    ));
    const frontBay = markNamedPart(makeMesh('front_core_bay', frontBayGeo, matRubber));
    frontBay.position.set(L.bayX, L.bayCenterY, frontZ + L.bayD * 0.5 - 0.004 * S);
    animGroup.add(frontBay);
    frontBayGeo.dispose();

    const corePivot = mountPivotAtLocal('core_pivot', animGroup, [L.bayX, L.bayCenterY, frontZ + 0.008 * S], {
        role: 'energy_core', kind: 'rigid_pivot', axes: ['z'], limitsDeg: { z: [-10, 10] }
    });
    const barCount = 5;
    const litCount = Math.max(1, Math.min(barCount, Math.round(chargeLevel * barCount)));
    const innerBayH = L.bayH - 0.032 * S;
    const barGap = 0.006 * S;
    const barH = (innerBayH - barGap * (barCount - 1)) / barCount;
    const barW = L.bayW - 0.036 * S;
    const barGeo = makeRoundedBox(barW, barH, 0.009 * S, 0.003 * S, 1, 2.2);
    for (let i = 0; i < barCount; i++) {
        const yOff = -innerBayH * 0.5 + barH * 0.5 + i * (barH + barGap);
        const isLit = i < litCount;
        const bar = makeMesh(`cell_bar_${i + 1}`, barGeo, isLit ? matCore : matCoreDim, false);
        bar.position.set(0, yOff, 0);
        corePivot.add(bar);
    }
    barGeo.dispose();

    const glassGeo = makeRoundedBox(L.bayW - 0.022 * S, L.bayH - 0.022 * S, 0.005 * S, 0.002 * S, 1, 2.2);
    const sightGlass = markNamedPart(makeMesh('cell_sight_glass', glassGeo, matGlass, false));
    sightGlass.position.set(L.bayX, L.bayCenterY, frontZ + L.bayD - 0.006 * S);
    animGroup.add(sightGlass);
    glassGeo.dispose();

    const frontPlateH = L.cardH * 0.21;
    const frontPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cardW * 0.72, frontPlateH, 0.008 * S, 0.003 * S, 1, 2.2));
    const frontPlate = makeMesh('front_decal_plate', frontPlateGeo, matRubber);
    frontPlate.position.set(0, L.cardH * 0.18, frontZ + 0.002 * S);
    animGroup.add(frontPlate);
    frontPlateGeo.dispose();
    mountSurfaceDecal('front_telemetry_decal', frontPlate, matFrontDecal, [L.cardW * 0.66, frontPlateH * 0.84], {
        face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });

    const ledX = -L.halfW + 0.044 * S;
    const ledY = L.cardH - 0.042 * S;
    const ledBezelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rLed * 0.78, 0], [L.rLed * 1.38, 0], [L.rLed * 1.28, 0.009 * S], [L.rLed * 0.78, 0.009 * S]
    ], 12));
    const ledBezel = makeMesh('status_led_bezel', ledBezelGeo, matContacts);
    ledBezel.rotation.x = Math.PI * 0.5;
    ledBezel.position.set(ledX, ledY, frontZ - 0.002 * S);
    animGroup.add(ledBezel);
    ledBezelGeo.dispose();

    const ledDomeGeo = new THREE.SphereGeometry(L.rLed * 0.82, 10, 8);
    const ledDome = makeMesh('status_led_dome', ledDomeGeo, matCore, false);
    ledDome.scale.set(1, 1, 0.65);
    ledDome.position.set(ledX, ledY, frontZ + 0.005 * S);
    animGroup.add(ledDome);
    ledDomeGeo.dispose();

    const termSpanW = L.cardW - L.chamferSize - 0.042 * S;
    const termCenterX = -L.chamferSize * 0.5 - 0.004 * S;
    const termBayGeo = bakeConvexEdgeHighlight(makeRoundedBox(termSpanW, 0.022 * S, L.cardD * 0.78, 0.004 * S, 1, 2.3));
    const termBay = markNamedPart(makeMesh('top_terminal_bay', termBayGeo, matRubber));
    termBay.position.set(termCenterX, topY + 0.004 * S, 0);
    animGroup.add(termBay);
    termBayGeo.dispose();

    const pinGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, 0.018 * S, L.cardD * 0.52, 0.003 * S, 1, 2.2));
    const pinStep = (termSpanW - 0.036 * S) / 4;
    for (let i = 0; i < 5; i++) {
        const pin = makeMesh(`contact_pin_${i + 1}`, pinGeo, matContacts);
        pin.position.set(termCenterX - (termSpanW - 0.036 * S) * 0.5 + i * pinStep, topY + 0.016 * S, 0);
        animGroup.add(pin);
    }
    pinGeo.dispose();

    const latchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, 0.024 * S, L.cardD * 0.58, 0.004 * S, 1, 2.3));
    const latch = makeMesh('polarity_latch', latchGeo, matMetal);
    latch.position.set(-L.halfW + 0.024 * S, topY + 0.010 * S, 0);
    animGroup.add(latch);
    latchGeo.dispose();

    const backBayGeo = bakeConvexEdgeHighlight(makeRecessedPanel(
        L.bayW, L.backBayH, 0.018 * S, 0.012 * S, 0.010 * S, 0.003 * S, { face: '-z' }
    ));
    const backBay = markNamedPart(makeMesh('back_heatsink_bay', backBayGeo, matRubber));
    backBay.position.set(L.bayX, L.backBayCenterY, backZ - 0.005 * S);
    animGroup.add(backBay);
    backBayGeo.dispose();

    const finGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bayW - 0.032 * S, 0.010 * S, 0.012 * S, 0.002 * S, 1, 2.2));
    for (let i = 0; i < 4; i++) {
        const fy = L.backBayCenterY + (i - 1.5) * ((L.backBayH - 0.036 * S) / 3.4);
        const fin = makeMesh(`heatsink_fin_${i + 1}`, finGeo, matMetal);
        fin.position.set(L.bayX, fy, backZ - 0.008 * S);
        animGroup.add(fin);
    }
    finGeo.dispose();

    const backPlateH = L.cardH * 0.22;
    const backPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cardW * 0.72, backPlateH, 0.008 * S, 0.003 * S, 1, 2.2));
    const backPlate = makeMesh('back_spec_plate', backPlateGeo, matRubber);
    backPlate.position.set(0, L.cardH * 0.22, backZ - 0.002 * S);
    animGroup.add(backPlate);
    backPlateGeo.dispose();
    mountSurfaceDecal('back_spec_decal', backPlate, matBackDecal, [L.cardW * 0.66, backPlateH * 0.84], {
        face: '-z', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });

    const screwGeo = new THREE.CylinderGeometry(L.rScrew, L.rScrew, 0.008 * S, 6);
    for (const [si, sx, sy] of [
        [1, -L.halfW + 0.024 * S, L.cardH - 0.024 * S],
        [2, -L.halfW + 0.024 * S, 0.028 * S],
        [3, L.halfW - 0.024 * S, 0.028 * S],
        [4, L.halfW - 0.024 * S, L.cardH - L.chamferSize - 0.022 * S]
    ]) {
        const screw = makeMesh(`back_screw_${si}`, screwGeo, matMetal);
        screw.rotation.x = Math.PI * 0.5;
        screw.position.set(sx, sy, backZ - 0.002 * S);
        animGroup.add(screw);
    }
    screwGeo.dispose();

    const rimGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cardW * 0.88, 0.022 * S, L.cardD * 0.96, 0.005 * S, 1, 2.3));
    const bottomRim = makeMesh('bottom_dock_rim', rimGeo, matMetal);
    bottomRim.position.set(0, 0.011 * S, 0);
    animGroup.add(bottomRim);
    rimGeo.dispose();

    const ejectTabGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.048 * S, L.cardD * 0.55, 0.004 * S, 1, 2.3));
    const ejectTab = makeMesh('side_eject_tab', ejectTabGeo, matContacts);
    ejectTab.position.set(-L.halfW - 0.006 * S, L.cardH * 0.34, 0);
    animGroup.add(ejectTab);
    ejectTabGeo.dispose();

    if (hasArmorFrame) {
        const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cardW + 0.026 * S, 0.032 * S, L.cardD + 0.028 * S, 0.007 * S, 2, 2.4));
        const dockFoot = markNamedPart(makeMesh('armor_dock_foot', footGeo, matRubber));
        dockFoot.position.set(0, 0.016 * S, 0);
        animGroup.add(dockFoot);
        footGeo.dispose();

        const bumperGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.056 * S, L.cardD + 0.022 * S, 0.010 * S, 2, 2.4));
        for (const [bName, bx, by] of [
            ['bumper_bl', -L.halfW + 0.012 * S, 0.028 * S],
            ['bumper_br', L.halfW - 0.012 * S, 0.028 * S],
            ['bumper_tl', -L.halfW + 0.012 * S, L.cardH - 0.018 * S]
        ]) {
            const bumper = makeMesh(bName, bumperGeo, matRubber);
            bumper.position.set(bx, by, 0);
            animGroup.add(bumper);
        }
        bumperGeo.dispose();

        const chamferBumperGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, 0.026 * S, L.cardD + 0.020 * S, 0.006 * S, 1, 2.3));
        const chamferBumper = makeMesh('bumper_tr_chamfer', chamferBumperGeo, matRubber);
        chamferBumper.position.set(L.halfW - L.chamferSize * 0.5 + 0.004 * S, L.cardH - L.chamferSize * 0.5 + 0.004 * S, 0);
        chamferBumper.rotation.z = -Math.PI * 0.25;
        animGroup.add(chamferBumper);
        chamferBumperGeo.dispose();

        const railH = L.cardH * 0.44;
        const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, railH, L.cardD + 0.014 * S, 0.005 * S, 1, 2.3));
        const ribGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, 0.014 * S, L.cardD + 0.020 * S, 0.003 * S, 1, 2.2));
        for (const [sideTag, sgn] of [['l', -1], ['r', 1]]) {
            const rail = makeMesh(`grip_rail_${sideTag}`, railGeo, matRubber);
            rail.position.set(sgn * (L.halfW + 0.004 * S), L.cardH * 0.52, 0);
            animGroup.add(rail);
            for (let k = 0; k < 3; k++) {
                const rib = makeMesh(`grip_rib_${sideTag}_${k + 1}`, ribGeo, matMetal);
                rib.position.set(sgn * (L.halfW + 0.007 * S), L.cardH * 0.52 + (k - 1) * (railH * 0.28), 0);
                animGroup.add(rib);
            }
        }
        railGeo.dispose();
        ribGeo.dispose();

        const guardGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bayW + 0.016 * S, 0.012 * S, 0.010 * S, 0.003 * S, 1, 2.2));
        for (const [gi, gyOff] of [[1, L.bayH * 0.22], [2, -L.bayH * 0.22]]) {
            const guard = makeMesh(`guard_rib_${gi}`, guardGeo, matMetal);
            guard.position.set(L.bayX, L.bayCenterY + gyOff, frontZ + L.bayD + 0.002 * S);
            animGroup.add(guard);
        }
        guardGeo.dispose();
    }

    addSocket('pickup_center', animGroup, [0, L.cardH * 0.5, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_card_battery_main', type: 'box', parentNode: animGroup, layer: 'pickup' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'auto-bottom',
        rigMetrics: {}
    });
}