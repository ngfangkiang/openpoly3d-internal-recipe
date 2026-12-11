// Asset: rocket_battery_pack | Pack: wearables_accessory_pack | OpenPoly3D V1.0 Recipe
// Wearable sci-fi rocket battery pack with twin thrusters, sliding battery cell, and conformed harness.

export const meta = {
    id: 'rocket_battery_pack',
    name: 'Rocket Battery Pack',
    pack: 'wearables_accessory_pack',
    archetype: 'wearable_accessory',
    rigClass: 'hinge_mechanism',
    pivot: 'attach-point',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.42, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_back', 'thruster_boost', 'replaceable_battery'],
    sceneTags: ['backpack', 'rocket', 'battery', 'jetpack', 'scifi', 'wearable', 'back_mount'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 35, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'orbital_crimson', options: ['orbital_crimson', 'hazard_amber', 'cobalt_ion'] },
        strapMode: { type: 'select', group: 'proportion', default: 'worn', options: ['worn', 'tucked'] },
        packHeight: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 },
        cellSlideAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        hasAuxBooster: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Orbital Crimson Hero',
            values: { colorway: 'orbital_crimson', strapMode: 'worn', packHeight: 1.0, cellSlideAmount: 0.0, hasAuxBooster: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Stowed',
            values: { colorway: 'orbital_crimson', strapMode: 'tucked', packHeight: 0.85, cellSlideAmount: 0.0, hasAuxBooster: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Heavy Booster Max',
            values: { colorway: 'hazard_amber', strapMode: 'worn', packHeight: 1.2, cellSlideAmount: 0.4, hasAuxBooster: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Night Cell Swap',
            values: { colorway: 'cobalt_ion', strapMode: 'worn', packHeight: 1.05, cellSlideAmount: 0.8, hasAuxBooster: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Hazard Stripped',
            values: { colorway: 'hazard_amber', strapMode: 'tucked', packHeight: 1.1, cellSlideAmount: 0.2, hasAuxBooster: false, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['scifi_trooper', 'plasma_battery_cell', 'thruster_flame_vfx', 'eva_flight_helmet'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, strictLayout, lodSeg,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeFaceted,
        makeCanvasDecal, mountSurfaceDecal,
        inferEquipmentRoleProfile, evalWearableClearance, makeTorsoConformedStrap,
        registerStyleUpdater, markNamedPart, addSocket, addCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['orbital_crimson', 'hazard_amber', 'cobalt_ion'], 'orbital_crimson');
    const strapMode = pick(options.strapMode, ['worn', 'tucked'], 'worn');
    const packHeight = clamp(options.packHeight, 0.85, 1.2, 1.0);
    const cellSlideAmount = clamp(options.cellSlideAmount, 0.0, 1.0, 0.0);
    const hasAuxBooster = options.hasAuxBooster !== undefined ? Boolean(options.hasAuxBooster) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, strapMode, packHeight, cellSlideAmount, hasAuxBooster, nightMode, scale: S });

    const PALETTES = {
        orbital_crimson: { primary: '#C93B4B', trim: '#343B44', metal: '#B8C4D0', brass: '#D4A24C', strap: '#4A3525', core: '#00E5FF', stripe: '#FFF6E5' },
        hazard_amber: { primary: '#DF8A28', trim: '#2E333B', metal: '#9EAAB6', brass: '#C79642', strap: '#3E362E', core: '#FF9E2C', stripe: '#22262C' },
        cobalt_ion: { primary: '#2F6FD6', trim: '#2B3340', metal: '#C4D0DC', brass: '#D4A24C', strap: '#2D3748', core: '#38F2FF', stripe: '#EEF5FB' }
    };
    const pal = PALETTES[colorway] || PALETTES.orbital_crimson;

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const clr = evalWearableClearance('backpack', {
        pauldronsTier: roleProfile.recommendedPauldronsTier,
        buildWidth: roleProfile.hostBuildWidth,
        fitClearance: 1.0
    });

    const bodyH = 0.42 * S * packHeight;
    const bodyW = 0.29 * S;
    const bodyD = 0.16 * S;
    const backPadD = 0.036 * S;
    const swayY = 0.12 * S * packHeight;
    const swayZ = Math.max(0.032 * S, (clr.mountZ || 0.028) * S);
    const bodyCenterY = -0.10 * S * packHeight;
    const bodyCenterZ = backPadD * 0.5 + bodyD * 0.5 - 0.012 * S;
    const podX = bodyW * 0.5 + 0.072 * S;
    const podZ = bodyCenterZ + 0.008 * S;
    const podH = bodyH * 0.74;
    const rPod = 0.056 * S;
    const rNozzle = 0.050 * S;
    const nozzleTopY = bodyCenterY - podH * 0.5 + 0.015 * S;
    const nozzleH = 0.105 * S;
    const nozzleExitY = nozzleTopY - nozzleH;

    const L = strictLayout({
        S,
        packHeight,
        bodyW,
        bodyH,
        bodyD,
        backPadW: bodyW * 0.88,
        backPadH: bodyH * 0.86,
        backPadD,
        swayY,
        swayZ,
        bodyCenterY,
        bodyCenterZ,
        frontZ: bodyCenterZ + bodyD * 0.5,
        topY: bodyCenterY + bodyH * 0.5,
        botY: bodyCenterY - bodyH * 0.5,
        bayW: bodyW * 0.64,
        bayH: bodyH * 0.46,
        podX,
        podZ,
        podH,
        rPod,
        rNozzle,
        nozzleTopY,
        nozzleH,
        nozzleExitY,
        rCore: 0.034 * S,
        coreH: bodyH * 0.34,
        cellW: bodyW * 0.46,
        cellH: 0.15 * S * packHeight,
        cellD: 0.088 * S,
        maxSlideY: 0.13 * S,
        rGauge: 0.032 * S,
        rCable: 0.012 * S,
        rRivet: 0.008 * S
    });

    const matChassis = makeMat('mat_pack_chassis', 'primary_surface', {
        color: pal.primary, roughness: 0.42, metalness: 0.08,
        microTexture: true, microKind: 'panel_lines', weathering: 'subtle'
    });
    const matTrim = makeMat('mat_pack_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.84, metalness: 0.04,
        microTexture: true, microKind: 'rubber', weathering: 'subtle'
    });
    const matMetal = makeMat('mat_pack_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88,
        microTexture: true, microKind: 'metal'
    });
    const matBrass = makeMat('mat_pack_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.86
    });
    const matStrap = makeMat('mat_pack_strap', 'cloth_accent', {
        color: pal.strap, roughness: 0.78, metalness: 0.02,
        microTexture: true, microKind: 'leather'
    });
    const matGlass = makeMat('mat_pack_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.34, depthWrite: false, side: THREE.FrontSide
    });
    const matCore = makeMat('mat_pack_core', 'emissive_core', {
        color: pal.core, roughness: 0.14, metalness: 0.10,
        emissive: pal.core, emissiveIntensity: nightMode ? 1.55 : 0.35,
        dayEmissive: pal.core, dayEmissiveIntensity: 0.35,
        nightEmissive: pal.core, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matPlateDecal = makeCanvasDecal('mat_decal_telemetry', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#1C222B';
        ctx.beginPath();
        ctx.roundRect(12, 12, w - 24, h - 24, 20);
        ctx.fill();
        ctx.lineWidth = 8;
        ctx.strokeStyle = pal.brass;
        ctx.stroke();

        ctx.fillStyle = pal.stripe;
        for (let i = 0; i < 4; i++) {
            const x0 = 36 + i * 44;
            ctx.beginPath();
            ctx.moveTo(x0, 32);
            ctx.lineTo(x0 + 24, 32);
            ctx.lineTo(x0 + 8, 66);
            ctx.lineTo(x0 - 16, 66);
            ctx.closePath();
            ctx.fill();
        }

        ctx.fillStyle = pal.core;
        ctx.fillRect(36, 92, w - 72, 14);
        ctx.fillStyle = '#EEF5FB';
        ctx.font = 'bold 46px sans-serif';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText('RKT-BAT 09', 36, 152, w - 72);

        ctx.fillStyle = pal.brass;
        ctx.font = 'bold 28px monospace';
        ctx.fillText('960V // THRUST CELL', 36, 204, w - 72);
    }, {
        width: 512, height: 256, roughness: 0.32, metalness: 0.08,
        dayEmissive: pal.core, dayEmissiveIntensity: 0.12,
        nightEmissive: pal.core, nightEmissiveIntensity: 0.65, nightUseAccent: true
    });

    const matGaugeDecal = makeCanvasDecal('mat_decal_gauge', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rad = w * 0.44;
        ctx.fillStyle = '#181E26';
        ctx.beginPath();
        ctx.arc(cx, cy, rad, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = '#EEF5FB';
        ctx.lineWidth = 6;
        for (let i = 0; i <= 8; i++) {
            const a = Math.PI * 0.75 + (i / 8) * Math.PI * 1.5;
            ctx.beginPath();
            ctx.moveTo(cx + Math.cos(a) * rad * 0.68, cy + Math.sin(a) * rad * 0.68);
            ctx.lineTo(cx + Math.cos(a) * rad * 0.88, cy + Math.sin(a) * rad * 0.88);
            ctx.stroke();
        }
        ctx.strokeStyle = '#FF5252';
        ctx.lineWidth = 10;
        ctx.beginPath();
        ctx.arc(cx, cy, rad * 0.78, Math.PI * 1.85, Math.PI * 2.25);
        ctx.stroke();

        ctx.strokeStyle = pal.core;
        ctx.lineWidth = 8;
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(cx + rad * 0.58, cy - rad * 0.34);
        ctx.stroke();

        ctx.fillStyle = pal.brass;
        ctx.beginPath();
        ctx.arc(cx, cy, 14, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = '#EEF5FB';
        ctx.font = 'bold 26px monospace';
        ctx.textAlign = 'center';
        ctx.fillText('kV', cx, cy + rad * 0.52, rad * 0.9);
    }, {
        width: 256, height: 256, clipCircle: true, roughness: 0.22, metalness: 0.08,
        dayEmissive: pal.core, dayEmissiveIntensity: 0.1,
        nightEmissive: pal.core, nightEmissiveIntensity: 0.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.orbital_crimson;
        if (matByName.mat_pack_chassis) matByName.mat_pack_chassis.color.set(p.primary);
        if (matByName.mat_pack_trim) matByName.mat_pack_trim.color.set(p.trim);
        if (matByName.mat_pack_metal) matByName.mat_pack_metal.color.set(p.metal);
        if (matByName.mat_pack_brass) matByName.mat_pack_brass.color.set(p.brass);
        if (matByName.mat_pack_strap) matByName.mat_pack_strap.color.set(p.strap);
        if (matByName.mat_pack_core) {
            matByName.mat_pack_core.color.set(p.core);
            setDayEmissive(matByName.mat_pack_core, p.core, 0.35);
            setNightEmissive(matByName.mat_pack_core, p.core, 1.55);
        }
    });

    // ---- 1. Back Harness Plate & Conformed Straps (animGroup) ----
    const backPlate = markNamedPart(makeMesh('harness_backplate', makeRoundedBox(L.backPadW, L.backPadH, L.backPadD, 0.016 * S, 2, 2.4), matTrim));
    backPlate.position.set(0, L.swayY + L.bodyCenterY, L.backPadD * 0.5 + 0.002 * S);
    animGroup.add(backPlate);

    const lumbarPad = makeMesh('harness_lumbar_pad', makeRoundedBox(L.backPadW * 0.78, 0.075 * S, 0.022 * S, 0.012 * S, 2, 2.4), matStrap);
    lumbarPad.position.set(0, L.swayY + L.botY + 0.065 * S, 0.012 * S);
    animGroup.add(lumbarPad);

    for (const [idx, sgn] of [-1, 1].entries()) {
        const side = sgn < 0 ? 'l' : 'r';
        const lugTop = makeMesh(`strap_lug_top_${side}`, makeRoundedBox(0.044 * S, 0.036 * S, 0.034 * S, 0.008 * S, 2, 2.3), matMetal);
        lugTop.position.set(sgn * (L.backPadW * 0.36), L.swayY + 0.02 * S, 0.024 * S);
        const lugBot = makeMesh(`strap_lug_bot_${side}`, makeRoundedBox(0.044 * S, 0.034 * S, 0.034 * S, 0.008 * S, 2, 2.3), matMetal);
        lugBot.position.set(sgn * (L.backPadW * 0.40), L.swayY + L.botY + 0.055 * S, 0.022 * S);
        animGroup.add(lugTop, lugBot);

        if (strapMode === 'worn') {
            const startA = [sgn * (L.backPadW * 0.35), L.swayY + 0.015 * S, 0.018 * S];
            const endA = [sgn * (L.backPadW * 0.39), L.swayY + L.botY + 0.055 * S, 0.016 * S];
            const strapGeo = makeTorsoConformedStrap(clr, startA, endA, {
                mode: 'over_shoulder',
                strapWidth: 0.042 * S,
                strapThick: 0.014 * S,
                inBackMountSpace: true,
                zeroOrigin: false
            });
            animGroup.add(markNamedPart(makeMesh(`shoulder_strap_${side}`, strapGeo, matStrap)));

            const buckle = makeMesh(`strap_buckle_${side}`, makeRoundedBox(0.048 * S, 0.028 * S, 0.018 * S, 0.005 * S, 2, 2.3), matBrass);
            buckle.position.set(sgn * (L.backPadW * 0.37), L.swayY + 0.015 * S, 0.034 * S);
            animGroup.add(buckle);
        } else {
            const stowedLoop = makeMesh(`strap_stowed_${side}`, makeTaperedTube([
                [sgn * (L.backPadW * 0.35), L.swayY + 0.015 * S, 0.026 * S],
                [sgn * (L.backPadW * 0.44), L.swayY - 0.04 * S, 0.042 * S],
                [sgn * (L.backPadW * 0.40), L.swayY + L.botY + 0.055 * S, 0.026 * S]
            ], [0.013 * S, 0.015 * S, 0.013 * S], 10, 6, { profile: 'strap', aspect: 0.45 }), matStrap);
            animGroup.add(stowedLoop);
        }
        if (idx === 0) {
            const hingeBar = makeMesh('harness_sway_bar', makeRoundedBox(L.backPadW * 0.72, 0.030 * S, 0.034 * S, 0.009 * S, 2, 2.3), matMetal);
            hingeBar.position.set(0, L.swayY, L.swayZ);
            animGroup.add(hingeBar);
        }
    }

    // ---- 2. Main Articulated Pack Body (pack_sway_pivot) ----
    const packSwayPivot = markNamedPart(mountPivotAtLocal('pack_sway_pivot', animGroup, [0, L.swayY, L.swayZ], {
        role: 'pack_sway', kind: 'rigid_pivot', order: 'XYZ', axes: ['x', 'z'],
        limitsDeg: { x: [-4, 14], z: [-5, 5] }
    }));

    const mainChassis = markNamedPart(makeMesh('pack_main_chassis', makeRoundedBox(L.bodyW, L.bodyH, L.bodyD, 0.032 * S, 2, 2.45, 0.94), matChassis));
    mainChassis.position.set(0, L.bodyCenterY, L.bodyCenterZ);
    packSwayPivot.add(mainChassis);

    const crownHood = makeMesh('pack_crown_hood', makeRoundedBox(L.bodyW * 0.88, 0.056 * S, L.bodyD * 0.88, 0.020 * S, 2, 2.4), matTrim);
    crownHood.position.set(0, L.topY + 0.014 * S, L.bodyCenterZ - 0.004 * S);
    const botSkirt = makeMesh('pack_bottom_skirt', makeRoundedBox(L.bodyW * 0.86, 0.052 * S, L.bodyD * 0.84, 0.018 * S, 2, 2.4), matTrim);
    botSkirt.position.set(0, L.botY - 0.012 * S, L.bodyCenterZ - 0.004 * S);
    packSwayPivot.add(crownHood, botSkirt);

    // Front recessed plasma core bay
    const frontBay = markNamedPart(makeMesh('pack_front_bay', makeRecessedPanel(L.bayW, L.bayH, 0.044 * S, 0.022 * S, 0.030 * S, 0.008 * S, { upAxis: '+z' }), matTrim));
    frontBay.position.set(0, L.bodyCenterY - 0.02 * S * packHeight, L.frontZ + 0.006 * S);
    packSwayPivot.add(frontBay);

    // Upper armor nameplate slab for unobstructed decal
    const plateHost = makeMesh('pack_nameplate_housing', makeRoundedBox(L.bodyW * 0.72, 0.088 * S, 0.026 * S, 0.009 * S, 2, 2.35), matChassis);
    plateHost.position.set(0, L.topY - 0.068 * S, L.frontZ + 0.008 * S);
    packSwayPivot.add(plateHost);

    mountSurfaceDecal('decal_pack_telemetry', plateHost, matPlateDecal, [L.bodyW * 0.64, 0.072 * S], {
        face: '+z', shape: 'rect', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: packSwayPivot
    });

    // Protective roll-cage bars across core bay
    for (const sgn of [-1, 1]) {
        const cageBar = makeStrutBetween(
            `core_cage_bar_${sgn < 0 ? 'l' : 'r'}`,
            [sgn * L.bayW * 0.34, L.bodyCenterY - 0.02 * S * packHeight - L.bayH * 0.42, L.frontZ + 0.028 * S],
            [sgn * L.bayW * 0.34, L.bodyCenterY - 0.02 * S * packHeight + L.bayH * 0.42, L.frontZ + 0.028 * S],
            0.007 * S, matBrass, { embed: 0.012 * S, radialSeg: 8, parent: packSwayPivot }
        );
        packSwayPivot.add(cageBar);
    }

    // Corner rivets on chassis front
    for (const [rx, ry] of [[-1, 1], [1, 1], [-1, -1], [1, -1]]) {
        const riv = makeMesh(`chassis_rivet_${rx < 0 ? 'l' : 'r'}_${ry > 0 ? 't' : 'b'}`, makeLatheProfile([
            [0, 0], [L.rRivet, 0], [L.rRivet, 0.005 * S], [L.rRivet * 0.6, 0.009 * S], [0, 0.010 * S]
        ], 8), matBrass);
        riv.rotation.x = Math.PI * 0.5;
        riv.position.set(rx * (L.bodyW * 0.41), L.bodyCenterY + ry * (L.bodyH * 0.40), L.frontZ - 0.002 * S);
        packSwayPivot.add(riv);
    }

    // ---- 3. Central Plasma Battery Core (core_pivot) ----
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', packSwayPivot, [0, L.bodyCenterY - 0.02 * S * packHeight, L.frontZ + 0.004 * S], {
        role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 24, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    const coreCrystal = makeMesh('plasma_core_cell', makeFaceted(makeLatheProfile([
        [0, -L.coreH * 0.5],
        [L.rCore * 0.75, -L.coreH * 0.36],
        [L.rCore, 0],
        [L.rCore * 0.75, L.coreH * 0.36],
        [0, L.coreH * 0.5]
    ], 6)), matCore, false);
    corePivot.add(coreCrystal);

    const glassTube = makeMesh('plasma_core_glass', makeLatheProfile([
        [0, -L.coreH * 0.52],
        [L.rCore * 1.38, -L.coreH * 0.52],
        [L.rCore * 1.42, 0],
        [L.rCore * 1.38, L.coreH * 0.52],
        [0, L.coreH * 0.52]
    ], lodSeg(16, 12)), matGlass, false);
    glassTube.position.set(0, L.bodyCenterY - 0.02 * S * packHeight, L.frontZ + 0.004 * S);
    packSwayPivot.add(glassTube);

    for (const [tag, yOff] of [['top', L.coreH * 0.52], ['bot', -L.coreH * 0.52]]) {
        const cap = makeMesh(`core_cap_${tag}`, makeLatheProfile([
            [0, -0.012 * S], [L.rCore * 1.55, -0.012 * S], [L.rCore * 1.55, 0.012 * S], [0, 0.012 * S]
        ], lodSeg(14, 10)), matBrass);
        cap.position.set(0, L.bodyCenterY - 0.02 * S * packHeight + yOff, L.frontZ + 0.004 * S);
        packSwayPivot.add(cap);
    }

    // ---- 4. Sliding Replaceable Battery Cartridge (pouch_slide_pivot) ----
    const pouchSlidePivot = markNamedPart(mountPivotAtLocal('pouch_slide_pivot', packSwayPivot, [0, L.topY + 0.010 * S, L.bodyCenterZ], {
        role: 'battery_slide', kind: 'prismatic_slide', axes: ['y'],
        limitsMeters: { y: [0, L.maxSlideY] },
        defaultOpenRatio: cellSlideAmount
    }));
    const pouchSlideOffset = makeOffsetGroup(pouchSlidePivot, 'pouch_slide_offset', {
        rot: [0, 0, 0],
        pos: [0, cellSlideAmount * L.maxSlideY, 0]
    });

    const cellBody = markNamedPart(makeMesh('battery_cartridge_body', makeRoundedBox(L.cellW, L.cellH, L.cellD, 0.014 * S, 2, 2.4), matMetal));
    cellBody.position.set(0, 0.018 * S, 0);
    const cellCap = makeMesh('battery_cartridge_cap', makeRoundedBox(L.cellW * 1.06, 0.036 * S, L.cellD * 1.06, 0.010 * S, 2, 2.35), matChassis);
    cellCap.position.set(0, 0.018 * S + L.cellH * 0.5, 0);
    const cellHandle = makeMesh('battery_pull_handle', makeTaperedTube([
        [-L.cellW * 0.34, 0.028 * S + L.cellH * 0.5, 0],
        [-L.cellW * 0.28, 0.072 * S + L.cellH * 0.5, 0],
        [L.cellW * 0.28, 0.072 * S + L.cellH * 0.5, 0],
        [L.cellW * 0.34, 0.028 * S + L.cellH * 0.5, 0]
    ], 0.009 * S, 12, 8), matBrass);
    pouchSlideOffset.add(cellBody, cellCap, cellHandle);

    // 3-bar charge status LEDs on battery cartridge front
    for (let i = 0; i < 3; i++) {
        const led = makeMesh(`battery_led_${i + 1}`, makeRoundedBox(0.024 * S, 0.010 * S, 0.010 * S, 0.003 * S, 1, 2.2), matCore, false);
        led.position.set((i - 1) * 0.032 * S, 0.018 * S + L.cellH * 0.5, L.cellD * 0.53);
        pouchSlideOffset.add(led);
    }

    // ---- 5. Hinged Lower Service Hatch (flap_lid_pivot) ----
    const flapLidPivot = markNamedPart(mountPivotAtLocal('flap_lid_pivot', packSwayPivot, [0, L.botY + 0.048 * S, L.frontZ + 0.008 * S], {
        role: 'hatch_lid', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-95, 0] }
    }));
    const hatchDoor = makeMesh('service_hatch_door', makeRoundedBox(L.bodyW * 0.52, 0.062 * S, 0.018 * S, 0.006 * S, 2, 2.3), matMetal);
    hatchDoor.position.set(0, -0.026 * S, 0.008 * S);
    const hatchLatch = makeMesh('service_hatch_latch', makeRoundedBox(0.038 * S, 0.014 * S, 0.014 * S, 0.004 * S, 1, 2.2), matBrass);
    hatchLatch.position.set(0, -0.044 * S, 0.018 * S);
    flapLidPivot.add(hatchDoor, hatchLatch);

    // ---- 6. Twin Rocket Thruster Pods (-X = Left, +X = Right) ----
    const podSeg = lodSeg(18, 12);
    for (const sgn of [-1, 1]) {
        const side = sgn < 0 ? 'l' : 'r';

        // Main cylindrical fuel/capacitor tank
        const tankGeo = makeLatheProfile([
            [0, -L.podH * 0.5],
            [L.rPod * 0.86, -L.podH * 0.48],
            [L.rPod, -L.podH * 0.34],
            [L.rPod, L.podH * 0.34],
            [L.rPod * 0.88, L.podH * 0.46],
            [L.rPod * 0.52, L.podH * 0.56],
            [0, L.podH * 0.58]
        ], podSeg);
        const tankMesh = markNamedPart(makeMesh(`thruster_pod_${side}`, tankGeo, matChassis));
        tankMesh.position.set(sgn * L.podX, L.bodyCenterY + 0.01 * S, L.podZ);
        packSwayPivot.add(tankMesh);

        // Dual reinforced metal cooling collars
        for (const [cIdx, yFrac] of [-0.24, 0.24].entries()) {
            const collar = makeMesh(`thruster_collar_${side}_${cIdx + 1}`, makeLatheProfile([
                [0, -0.016 * S], [L.rPod * 1.12, -0.016 * S], [L.rPod * 1.14, 0], [L.rPod * 1.12, 0.016 * S], [0, 0.016 * S]
            ], podSeg), matTrim);
            collar.position.set(sgn * L.podX, L.bodyCenterY + 0.01 * S + yFrac * L.podH, L.podZ);
            packSwayPivot.add(collar);
        }

        // Rocket exhaust nozzle bell (watertight concave inner throat + outer flared bell)
        const nozzleGeo = makeLatheProfile([
            [0, 0.016 * S],
            [L.rNozzle * 0.62, 0.016 * S],
            [L.rNozzle * 0.56, -0.016 * S],
            [L.rNozzle * 0.92, -L.nozzleH * 0.72],
            [L.rNozzle * 1.06, -L.nozzleH],
            [L.rNozzle * 0.86, -L.nozzleH],
            [L.rNozzle * 0.52, -L.nozzleH * 0.28],
            [0, -L.nozzleH * 0.24]
        ], podSeg);
        const nozzleMesh = markNamedPart(makeMesh(`thruster_nozzle_${side}`, nozzleGeo, matMetal));
        nozzleMesh.position.set(sgn * L.podX, L.nozzleTopY, L.podZ);
        packSwayPivot.add(nozzleMesh);

        // Glowing inner thruster throat ring
        const throatCore = makeMesh(`thruster_throat_${side}`, makeLatheProfile([
            [0, -0.014 * S], [L.rNozzle * 0.46, -0.014 * S], [L.rNozzle * 0.42, 0.008 * S], [0, 0.008 * S]
        ], 12), matCore, false);
        throatCore.position.set(sgn * L.podX, L.nozzleTopY - L.nozzleH * 0.30, L.podZ);
        packSwayPivot.add(throatCore);

        // Dual structural mounting bridges embedding into chassis & thruster pod
        for (const [bIdx, yFrac] of [-0.24, 0.24].entries()) {
            const bridgeY = L.bodyCenterY + 0.01 * S + yFrac * L.podH;
            const bridge = makeStrutBetween(
                `thruster_strut_${side}_${bIdx + 1}`,
                [sgn * (L.bodyW * 0.44), bridgeY, L.bodyCenterZ],
                [sgn * (L.podX - L.rPod * 0.5), bridgeY, L.podZ],
                0.018 * S, matMetal, { embed: 0.022 * S, radialSeg: 8, parent: packSwayPivot }
            );
            packSwayPivot.add(bridge);
        }

        // Conditional Auxiliary Booster Stabilizer Fins & Verniers
        if (hasAuxBooster) {
            const finPts = [
                [0, 0.095 * S],
                [0.092 * S, -0.035 * S],
                [0.082 * S, -0.105 * S],
                [0, -0.085 * S]
            ];
            const finGeo = makeBeveledExtrude(finPts, 0.014 * S, 0.004 * S, { axis: 'z', bevelSegments: 2 });
            const finMesh = markNamedPart(makeMesh(`aux_booster_fin_${side}`, finGeo, matChassis));
            finMesh.position.set(sgn * (L.podX + L.rPod * 0.78), L.bodyCenterY - 0.03 * S, L.podZ);
            if (sgn < 0) finMesh.rotation.y = Math.PI;
            packSwayPivot.add(finMesh);

            const vernier = makeMesh(`aux_vernier_${side}`, makeLatheProfile([
                [0, 0.018 * S], [0.022 * S, 0.018 * S], [0.016 * S, 0], [0.026 * S, -0.036 * S], [0, -0.036 * S]
            ], 10), matBrass);
            vernier.position.set(sgn * (L.podX + L.rPod * 0.72), L.bodyCenterY + L.podH * 0.28, L.podZ + 0.012 * S);
            vernier.rotation.z = sgn * -0.42;
            packSwayPivot.add(vernier);
        }
    }

    if (hasAuxBooster) {
        const rollBar = markNamedPart(makeMesh('aux_top_rollbar', makeTaperedTube([
            [-L.podX * 0.72, L.topY - 0.01 * S, L.bodyCenterZ - 0.01 * S],
            [-L.podX * 0.56, L.topY + 0.11 * S, L.bodyCenterZ - 0.02 * S],
            [L.podX * 0.56, L.topY + 0.11 * S, L.bodyCenterZ - 0.02 * S],
            [L.podX * 0.72, L.topY - 0.01 * S, L.bodyCenterZ - 0.01 * S]
        ], 0.011 * S, 14, 8), matMetal));
        packSwayPivot.add(rollBar);
    }

    // ---- 7. Asymmetric Hero Narrative Details ----
    // Left (-X): Insulated braided power conduit curving from top manifold into left thruster
    const conduit = markNamedPart(makeMesh('asym_power_conduit_l', makeTaperedTube([
        [-L.bodyW * 0.34, L.topY + 0.005 * S, L.bodyCenterZ + 0.02 * S],
        [-L.podX * 0.88, L.topY + 0.055 * S, L.podZ + 0.045 * S],
        [-L.podX - L.rPod * 0.18, L.bodyCenterY + L.podH * 0.26, L.podZ + L.rPod * 0.88],
        [-L.podX, L.bodyCenterY + L.podH * 0.06, L.podZ + L.rPod * 0.70]
    ], L.rCable, 16, 8), matTrim));
    packSwayPivot.add(conduit);

    const clampRing = makeMesh('asym_conduit_clamp_l', makeRoundedBox(0.028 * S, 0.022 * S, 0.028 * S, 0.006 * S, 1, 2.2), matBrass);
    clampRing.position.set(-L.podX - L.rPod * 0.15, L.bodyCenterY + L.podH * 0.25, L.podZ + L.rPod * 0.86);
    packSwayPivot.add(clampRing);

    // Right (+X): Telemetry whip antenna + circular pressure/voltage gauge
    const antBase = makeMesh('asym_antenna_base_r', makeLatheProfile([
        [0, 0], [0.020 * S, 0], [0.018 * S, 0.026 * S], [0.010 * S, 0.036 * S], [0.006 * S, 0.145 * S], [0, 0.148 * S]
    ], 10), matMetal);
    antBase.position.set(L.bodyW * 0.36, L.topY + 0.012 * S, L.bodyCenterZ - 0.022 * S);
    const antTip = makeMesh('asym_antenna_beacon_r', makeLatheProfile([
        [0, -0.012 * S], [0.013 * S, 0], [0, 0.014 * S]
    ], 10), matCore, false);
    antTip.position.set(L.bodyW * 0.36, L.topY + 0.162 * S, L.bodyCenterZ - 0.022 * S);
    packSwayPivot.add(antBase, antTip);

    const gaugeBezel = markNamedPart(makeMesh('asym_voltage_gauge_r', makeLatheProfile([
        [0, -0.014 * S], [L.rGauge * 1.12, -0.014 * S], [L.rGauge * 1.12, 0.010 * S],
        [L.rGauge * 0.96, 0.016 * S], [0, 0.016 * S]
    ], 16), matBrass));
    gaugeBezel.rotation.x = Math.PI * 0.5;
    gaugeBezel.position.set(L.podX, L.bodyCenterY + L.podH * 0.14, L.podZ + L.rPod * 0.94);
    packSwayPivot.add(gaugeBezel);

    mountSurfaceDecal('decal_voltage_gauge', gaugeBezel, matGaugeDecal, [L.rGauge * 1.72, L.rGauge * 1.72], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: false, parent: packSwayPivot
    });

    // ---- 8. Standard Sockets & Analytical Colliders ----
    addSocket('attach_root', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'backpack' });
    addSocket('thruster_fx_l', packSwayPivot, [-L.podX, L.nozzleExitY, L.podZ], [Math.PI, 0, 0], { accepts: ['vfx_thruster'] });
    addSocket('thruster_fx_r', packSwayPivot, [L.podX, L.nozzleExitY, L.podZ], [Math.PI, 0, 0], { accepts: ['vfx_thruster'] });

    addCollider({
        name: 'col_pack_body', type: 'box', parentNode: packSwayPivot,
        center: [0, L.bodyCenterY, L.bodyCenterZ],
        halfExtents: [L.bodyW * 0.54, L.bodyH * 0.54, L.bodyD * 0.62],
        layer: 'equipment'
    });
    addCollider({
        name: 'col_pod_l', type: 'capsule', parentNode: packSwayPivot,
        center: [-L.podX, L.bodyCenterY - 0.02 * S, L.podZ],
        radius: L.rPod * 1.12, height: L.podH + L.nozzleH, axis: 'y', layer: 'equipment'
    });
    addCollider({
        name: 'col_pod_r', type: 'capsule', parentNode: packSwayPivot,
        center: [L.podX, L.bodyCenterY - 0.02 * S, L.podZ],
        radius: L.rPod * 1.12, height: L.podH + L.nozzleH, axis: 'y', layer: 'equipment'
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