// Asset: spacewalk_eva_jetpack | Pack: wearables_accessory_pack | OpenPoly3D V1.0 Recipe
// Archetype: wearable_accessory (backpack / EVA MMU) | Rig: hinge_mechanism | Pivot: attach-point

export const meta = {
    id: 'spacewalk_eva_jetpack',
    name: 'Spacewalk EVA Jetpack',
    pack: 'wearables_accessory_pack',
    archetype: 'wearable_accessory',
    rigClass: 'hinge_mechanism',
    pivot: 'attach-point',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.48, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_back', 'thruster_gimbal', 'service_cartridge_slide'],
    sceneTags: ['backpack', 'jetpack', 'eva', 'space', 'scifi', 'wearable', 'back_mount'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 35, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'nasa_white', options: ['nasa_white', 'orbital_amber', 'stealth_titanium'] },
        pauldronsTier: { type: 'number', group: 'proportion', default: 2, min: 1, max: 3, step: 1 },
        strapMode: { type: 'select', group: 'structure', default: 'worn', options: ['worn', 'tucked'] },
        hasSidePods: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Orbital EVA Standard', values: { colorway: 'nasa_white', pauldronsTier: 2, strapMode: 'worn', hasSidePods: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Tucked Micro-Pack', values: { colorway: 'nasa_white', pauldronsTier: 1, strapMode: 'tucked', hasSidePods: false, openAmount: 0.0, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Heavy MMU Rig', values: { colorway: 'orbital_amber', pauldronsTier: 3, strapMode: 'worn', hasSidePods: true, openAmount: 0.4, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Deep Space Night', values: { colorway: 'stealth_titanium', pauldronsTier: 2, strapMode: 'worn', hasSidePods: true, openAmount: 0.8, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Slim Flight Core', values: { colorway: 'orbital_amber', pauldronsTier: 1, strapMode: 'worn', hasSidePods: false, openAmount: 0.6, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['eva_astronaut_helmet', 'orbital_tether_gloves', 'lunar_comm_visor', 'plasma_thruster_plume_vfx'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, strictLayout,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeStrutBetween, makeFaceted,
        makeCanvasDecal, mountSurfaceDecal,
        inferEquipmentRoleProfile, evalWearableClearance, makeTorsoConformedStrap, evalBackMountSideSign,
        registerStyleUpdater, markNamedPart, addSocket, addCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['nasa_white', 'orbital_amber', 'stealth_titanium'], 'nasa_white');
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 2);
    const strapMode = pick(options.strapMode, ['worn', 'tucked'], 'worn');
    const hasSidePods = options.hasSidePods !== undefined ? Boolean(options.hasSidePods) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, pauldronsTier, strapMode, hasSidePods, openAmount, nightMode, scale: S });

    const PALETTES = {
        nasa_white: { shell: '#EEF5FB', trim: '#3A414A', metal: '#B8C4D0', foil: '#D4A24C', strap: '#525964', accent: '#C93B4B', core: '#00E5FF' },
        orbital_amber: { shell: '#E2A03F', trim: '#2E333B', metal: '#B8C4D0', foil: '#D4A24C', strap: '#5A3A22', accent: '#2F6FD6', core: '#FF9E2C' },
        stealth_titanium: { shell: '#525964', trim: '#2E333B', metal: '#8E9AA8', foil: '#D4A24C', strap: '#3A414A', accent: '#FF9E2C', core: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.nasa_white;

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, hostRoleTrack: 'scifi_trooper' });
    const clr = evalWearableClearance('backpack', { pauldronsTier, buildWidth: roleProfile.hostBuildWidth, fitClearance: 1.0 });

    const L = strictLayout({
        S,
        backClearZ: Math.max(0.032 * S, (clr.backClearZ || 0.032) * S),
        torsoHalfW: (clr.torsoHalfW || 0.19) * S,
        swayPivotY: 0.14 * S,
        bodyW: 0.34 * S,
        bodyH: 0.44 * S,
        bodyD: 0.17 * S,
        bodyY: -0.14 * S,
        bodyZ: 0.095 * S,
        cartridgeW: 0.21 * S,
        cartridgeH: 0.13 * S,
        cartridgeD: 0.12 * S,
        thrusterX: 0.125 * S,
        thrusterY: -0.355 * S,
        thrusterZ: 0.095 * S,
        rNozzleTop: 0.028 * S,
        rNozzleExit: 0.052 * S,
        nozzleLen: 0.115 * S,
        tankX: 0.225 * S,
        tankY: -0.155 * S,
        tankZ: 0.092 * S,
        rTank: 0.056 * S,
        tankH: 0.34 * S,
        rGauge: 0.034 * S,
        rReel: 0.044 * S
    });

    const matShell = makeMat('mat_eva_shell', 'primary_surface', {
        color: pal.shell, roughness: 0.44, metalness: 0.06,
        microKind: 'panel_lines', weathering: 'subtle'
    });
    const matTrim = makeMat('mat_eva_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.72, metalness: 0.08,
        microKind: 'rubber', weathering: 'subtle'
    });
    const matMetal = makeMat('mat_eva_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matFoil = makeMat('mat_eva_foil', 'metal_hardware', {
        color: pal.foil, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88
    });
    const matStrap = makeMat('mat_eva_strap', 'cloth_accent', {
        color: pal.strap, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matAccent = makeMat('mat_eva_accent', 'secondary_trim', {
        color: pal.accent, roughness: 0.46, metalness: 0.06
    });
    const matGlass = makeMat('mat_eva_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.16,
        transparent: true, opacity: 0.42, depthWrite: false
    });
    const matCore = makeMat('mat_eva_core', 'emissive_core', {
        color: pal.core, roughness: 0.12, metalness: 0.10,
        emissive: pal.core, emissiveIntensity: nightMode ? 1.45 : 0.28,
        dayEmissive: pal.core, dayEmissiveIntensity: 0.28,
        nightEmissive: pal.core, nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    const matMissionDecal = makeCanvasDecal('mat_eva_mission_decal', (ctx, w, h) => {
        ctx.fillStyle = '#242A33';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 10;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = '#C93B4B';
        ctx.fillRect(24, 24, w - 48, 44);
        ctx.fillStyle = '#FFF6E5';
        ctx.font = 'bold 28px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('EVA-07 ORBITAL MMU', w * 0.5, 46, w - 64);
        ctx.fillStyle = '#00E5FF';
        ctx.font = 'bold 22px monospace';
        ctx.fillText('O2 98%  |  N2 240 BAR', w * 0.5, h * 0.56, w - 56);
        for (let i = 0; i < 6; i++) {
            ctx.fillStyle = i < 4 ? '#56A846' : '#FF9E2C';
            ctx.fillRect(38 + i * 74, h * 0.72, 56, 26);
        }
    }, { width: 512, height: 256, roughness: 0.36, metalness: 0.08, transparent: false, emissive: '#00E5FF', dayEmissiveIntensity: 0.08, nightEmissiveIntensity: 0.45 });

    const matGaugeDecal = makeCanvasDecal('mat_eva_gauge_decal', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rad = w * 0.46;
        ctx.fillStyle = '#1E242C';
        ctx.beginPath();
        ctx.arc(cx, cy, rad, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#B8C4D0';
        ctx.lineWidth = 10;
        ctx.stroke();
        for (let i = 0; i <= 8; i++) {
            const a = Math.PI * 0.75 + (i / 8) * Math.PI * 1.5;
            ctx.strokeStyle = i >= 6 ? '#FF3B6B' : '#EEF5FB';
            ctx.lineWidth = 6;
            ctx.beginPath();
            ctx.moveTo(cx + Math.cos(a) * rad * 0.68, cy + Math.sin(a) * rad * 0.68);
            ctx.lineTo(cx + Math.cos(a) * rad * 0.88, cy + Math.sin(a) * rad * 0.88);
            ctx.stroke();
        }
        ctx.strokeStyle = '#FF9E2C';
        ctx.lineWidth = 8;
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(cx + rad * 0.54, cy - rad * 0.32);
        ctx.stroke();
        ctx.fillStyle = '#EEF5FB';
        ctx.font = 'bold 26px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('BAR', cx, cy + rad * 0.52, rad * 0.9);
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.32, metalness: 0.05 });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.nasa_white;
        if (matByName.mat_eva_shell) matByName.mat_eva_shell.color.set(p.shell);
        if (matByName.mat_eva_trim) matByName.mat_eva_trim.color.set(p.trim);
        if (matByName.mat_eva_metal) matByName.mat_eva_metal.color.set(p.metal);
        if (matByName.mat_eva_foil) matByName.mat_eva_foil.color.set(p.foil);
        if (matByName.mat_eva_strap) matByName.mat_eva_strap.color.set(p.strap);
        if (matByName.mat_eva_accent) matByName.mat_eva_accent.color.set(p.accent);
        if (matByName.mat_eva_core) {
            matByName.mat_eva_core.color.set(p.core);
            setDayEmissive(matByName.mat_eva_core, p.core, 0.28);
            setNightEmissive(matByName.mat_eva_core, p.core, 1.45);
        }
    });

    // 1. Back-Mount Docking Frame & Conformed Harness (mounted on animGroup)
    const dockPlate = markNamedPart(makeMesh('eva_dock_plate', makeRoundedBox(0.24 * S, 0.32 * S, 0.028 * S, 0.010 * S, 2, 2.4), matTrim));
    dockPlate.position.set(0, 0.0, 0.014 * S);
    const dockClampTop = makeMesh('eva_dock_clamp_top', makeRoundedBox(0.18 * S, 0.036 * S, 0.036 * S, 0.008 * S, 2, 2.3), matMetal);
    dockClampTop.position.set(0, 0.14 * S, 0.022 * S);
    const dockClampBot = makeMesh('eva_dock_clamp_bot', makeRoundedBox(0.16 * S, 0.032 * S, 0.036 * S, 0.008 * S, 2, 2.3), matMetal);
    dockClampBot.position.set(0, -0.14 * S, 0.022 * S);
    animGroup.add(dockPlate, dockClampTop, dockClampBot);

    if (strapMode === 'worn') {
        for (const side of ['l', 'r']) {
            const sgn = evalBackMountSideSign(side, 'back_mount');
            const startAnchor = [sgn * L.torsoHalfW * 0.62, 0.15 * S, 0.022 * S];
            const endAnchor = [sgn * L.torsoHalfW * 0.72, -0.15 * S, 0.022 * S];
            const strapGeo = makeTorsoConformedStrap(clr, startAnchor, endAnchor, {
                mode: 'over_shoulder',
                strapWidth: 0.040 * S,
                strapThick: 0.012 * S,
                inBackMountSpace: true,
                zeroOrigin: false
            });
            const strapMesh = markNamedPart(makeMesh(`eva_harness_strap_${side}`, strapGeo, matStrap));
            const upperAnchorClip = makeMesh(`eva_strap_clip_top_${side}`, makeRoundedBox(0.048 * S, 0.026 * S, 0.024 * S, 0.006 * S, 2, 2.3), matMetal);
            upperAnchorClip.position.set(startAnchor[0], startAnchor[1], startAnchor[2]);
            const lowerAnchorClip = makeMesh(`eva_strap_clip_bot_${side}`, makeRoundedBox(0.046 * S, 0.024 * S, 0.024 * S, 0.006 * S, 2, 2.3), matMetal);
            lowerAnchorClip.position.set(endAnchor[0], endAnchor[1], endAnchor[2]);
            animGroup.add(strapMesh, upperAnchorClip, lowerAnchorClip);
        }
    }

    // 2. Primary Swaying PLSS / MMU Chassis
    const packSwayPivot = markNamedPart(mountPivotAtLocal('pack_sway_pivot', animGroup, [0, L.swayPivotY, L.backClearZ], {
        role: 'pack_sway', kind: 'rigid_pivot', order: 'XYZ', axes: ['x', 'z'],
        limitsDeg: { x: [-4, 14], z: [-5, 5] }
    }));

    const mainHousing = markNamedPart(makeMesh('eva_main_housing', makeRoundedBox(L.bodyW, L.bodyH, L.bodyD, 0.026 * S, 3, 2.45), matShell));
    mainHousing.position.set(0, L.bodyY, L.bodyZ);
    packSwayPivot.add(mainHousing);

    const upperShroud = makeMesh('eva_upper_shroud', makeRoundedBox(L.bodyW * 0.90, 0.095 * S, L.bodyD * 0.88, 0.020 * S, 2, 2.4), matTrim);
    upperShroud.position.set(0, L.bodyY + L.bodyH * 0.44, L.bodyZ - 0.004 * S);
    const lowerSkirt = makeMesh('eva_lower_skirt', makeRoundedBox(L.bodyW * 0.92, 0.078 * S, L.bodyD * 0.90, 0.016 * S, 2, 2.4), matTrim);
    lowerSkirt.position.set(0, L.bodyY - L.bodyH * 0.45, L.bodyZ - 0.002 * S);
    const foilBlanket = makeMesh('eva_thermal_foil_band', makeRoundedBox(L.bodyW * 1.03, 0.056 * S, L.bodyD * 0.62, 0.012 * S, 2, 2.3), matFoil);
    foilBlanket.position.set(0, L.bodyY + 0.01 * S, L.bodyZ - 0.008 * S);
    packSwayPivot.add(upperShroud, lowerSkirt, foilBlanket);

    // Top EVA grab roll-bar (details top-down view)
    const rollBarGeo = makeTaperedTube([
        [-L.bodyW * 0.36, L.bodyY + L.bodyH * 0.46, L.bodyZ + 0.02 * S],
        [-L.bodyW * 0.34, L.bodyY + L.bodyH * 0.60, L.bodyZ + 0.03 * S],
        [L.bodyW * 0.34, L.bodyY + L.bodyH * 0.60, L.bodyZ + 0.03 * S],
        [L.bodyW * 0.36, L.bodyY + L.bodyH * 0.46, L.bodyZ + 0.02 * S]
    ], 0.011 * S, 16, 8);
    packSwayPivot.add(markNamedPart(makeMesh('eva_top_rollbar', rollBarGeo, matMetal)));

    // Recessed rear avionics bay (proud of mainHousing +Z face -> zero Z-fighting)
    const avionicsBay = markNamedPart(makeMesh('eva_avionics_bay', makeRecessedPanel(L.bodyW * 0.70, L.bodyH * 0.36, 0.036 * S, 0.022 * S, 0.016 * S, 0.005 * S, { face: '+z' }), matTrim));
    avionicsBay.position.set(0, L.bodyY + 0.08 * S, L.bodyZ + L.bodyD * 0.5 + 0.012 * S);
    packSwayPivot.add(avionicsBay);

    mountSurfaceDecal('eva_mission_patch_decal', avionicsBay, matMissionDecal, [L.bodyW * 0.54, L.bodyH * 0.24], {
        face: '+z', shape: 'rect', surfaceOffset: 0.0045, insideRecess: true, recessDepth: 0.016 * S, parent: packSwayPivot
    });

    // Side heat-exchanger radiator fins (stepped outward cleanly)
    for (const side of ['l', 'r']) {
        const sgn = evalBackMountSideSign(side, 'back_mount');
        for (let i = 0; i < 3; i++) {
            const fin = makeMesh(`eva_radiator_fin_${side}_${i + 1}`, makeRoundedBox(0.018 * S, 0.022 * S, L.bodyD * 0.58, 0.004 * S, 2, 2.2), matMetal);
            fin.position.set(sgn * (L.bodyW * 0.5 + 0.004 * S), L.bodyY - 0.06 * S - i * 0.034 * S, L.bodyZ);
            packSwayPivot.add(fin);
        }
    }

    // 3. Central Ion Gyro Core (core_pivot)
    const coreBezel = makeMesh('eva_core_bezel', makeRoundedBox(0.115 * S, 0.115 * S, 0.030 * S, 0.016 * S, 2, 2.5), matMetal);
    coreBezel.position.set(0, L.bodyY - 0.105 * S, L.bodyZ + L.bodyD * 0.5 + 0.008 * S);
    packSwayPivot.add(coreBezel);

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', packSwayPivot, [0, L.bodyY - 0.105 * S, L.bodyZ + L.bodyD * 0.5 + 0.022 * S], {
        role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ', axes: ['z'], limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 14, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const coreCrystal = makeMesh('eva_gyro_core', makeFaceted(new THREE.OctahedronGeometry(0.036 * S, 0)), matCore, false);
    coreCrystal.scale.set(1.0, 1.0, 0.45);
    const coreRing = makeMesh('eva_gyro_ring', makeLatheProfile([
        [0.030 * S, -0.006 * S], [0.044 * S, -0.006 * S], [0.044 * S, 0.006 * S], [0.030 * S, 0.006 * S], [0.030 * S, -0.006 * S]
    ], 16), matFoil);
    coreRing.rotation.x = Math.PI * 0.5;
    corePivot.add(coreCrystal, coreRing);

    const coreGlass = makeMesh('eva_core_glass', makeRoundedBox(0.088 * S, 0.088 * S, 0.010 * S, 0.012 * S, 2, 2.5), matGlass, false);
    coreGlass.position.set(0, L.bodyY - 0.105 * S, L.bodyZ + L.bodyD * 0.5 + 0.034 * S);
    packSwayPivot.add(coreGlass);

    // 4. Prismatic Sliding Life-Support / Battery Cartridge (pouch_slide_pivot)
    const pouchSlidePivot = markNamedPart(mountPivotAtLocal('pouch_slide_pivot', packSwayPivot, [0, L.bodyY + L.bodyH * 0.48, L.bodyZ - 0.005 * S], {
        role: 'battery_cartridge_slide', kind: 'prismatic_slide', axes: ['y'],
        limitsMeters: { y: [0, 0.14 * S] }, defaultOpenRatio: openAmount
    }));
    const pouchSlideOffset = makeOffsetGroup(pouchSlidePivot, 'pouch_slide_offset', { rot: [0, 0, 0], pos: [0, openAmount * 0.11 * S, 0] });

    const cartridgeBody = markNamedPart(makeMesh('eva_battery_cartridge', makeRoundedBox(L.cartridgeW, L.cartridgeH, L.cartridgeD, 0.016 * S, 2, 2.4), matAccent));
    cartridgeBody.position.set(0, 0.02 * S, 0);
    const cartridgeCap = makeMesh('eva_cartridge_cap', makeRoundedBox(L.cartridgeW * 1.05, 0.026 * S, L.cartridgeD * 1.05, 0.008 * S, 2, 2.4), matShell);
    cartridgeCap.position.set(0, 0.082 * S, 0);
    const cartridgeHandle = makeMesh('eva_cartridge_handle', makeRoundedBox(L.cartridgeW * 0.52, 0.018 * S, 0.020 * S, 0.006 * S, 2, 2.3), matMetal);
    cartridgeHandle.position.set(0, 0.105 * S, 0);
    const chargeLedBar = makeMesh('eva_charge_led_bar', makeRoundedBox(L.cartridgeW * 0.58, 0.014 * S, 0.014 * S, 0.004 * S, 2, 2.2), matCore, false);
    chargeLedBar.position.set(0, 0.035 * S, L.cartridgeD * 0.5 + 0.004 * S);
    pouchSlideOffset.add(cartridgeBody, cartridgeCap, cartridgeHandle, chargeLedBar);

    // 5. Hero Asymmetry: Left (-X) High-Gain Antenna + Umbilical Hose; Right (+X) Tether Reel + Pressure Gauge
    const sgnL = evalBackMountSideSign('l', 'back_mount'); // -1
    const sgnR = evalBackMountSideSign('r', 'back_mount'); // +1

    const antBase = markNamedPart(makeMesh('eva_antenna_base_l', makeRoundedBox(0.044 * S, 0.048 * S, 0.044 * S, 0.009 * S, 2, 2.3), matMetal));
    antBase.position.set(sgnL * (L.bodyW * 0.42), L.bodyY + L.bodyH * 0.50, L.bodyZ - 0.015 * S);
    const antMast = makeMesh('eva_antenna_mast_l', makeTaperedTube([
        [sgnL * (L.bodyW * 0.42), L.bodyY + L.bodyH * 0.50, L.bodyZ - 0.015 * S],
        [sgnL * (L.bodyW * 0.48), L.bodyY + L.bodyH * 0.96, L.bodyZ - 0.025 * S]
    ], [0.008 * S, 0.003 * S], 10, 8), matMetal);
    const antTipBeacon = makeMesh('eva_antenna_beacon_l', makeFaceted(new THREE.OctahedronGeometry(0.012 * S, 0)), matCore, false);
    antTipBeacon.position.set(sgnL * (L.bodyW * 0.48), L.bodyY + L.bodyH * 0.97, L.bodyZ - 0.025 * S);
    const umbilicalHose = makeMesh('eva_umbilical_hose_l', makeTaperedTube([
        [sgnL * (L.bodyW * 0.46), L.bodyY + 0.14 * S, L.bodyZ + 0.03 * S],
        [sgnL * (L.bodyW * 0.58), L.bodyY + 0.04 * S, L.bodyZ + 0.075 * S],
        [sgnL * (L.bodyW * 0.56), L.bodyY - 0.09 * S, L.bodyZ + 0.068 * S],
        [sgnL * (L.bodyW * 0.45), L.bodyY - 0.16 * S, L.bodyZ + 0.02 * S]
    ], 0.012 * S, 18, 8), matTrim);
    packSwayPivot.add(antBase, antMast, antTipBeacon, umbilicalHose);

    const reelDrumGeo = makeLatheProfile([
        [0, -0.024 * S], [L.rReel, -0.024 * S], [L.rReel, -0.014 * S],
        [L.rReel * 0.74, -0.012 * S], [L.rReel * 0.74, 0.012 * S],
        [L.rReel, 0.014 * S], [L.rReel, 0.024 * S], [0, 0.024 * S]
    ], 18);
    const tetherReel = markNamedPart(makeMesh('eva_tether_reel_r', reelDrumGeo, matFoil));
    tetherReel.rotation.z = Math.PI * 0.5;
    tetherReel.position.set(sgnR * (L.bodyW * 0.5 + 0.018 * S), L.bodyY + 0.10 * S, L.bodyZ + 0.01 * S);
    packSwayPivot.add(tetherReel);

    const gaugeGeo = makeLatheProfile([
        [0, -0.016 * S], [L.rGauge, -0.016 * S], [L.rGauge, 0.016 * S], [0, 0.016 * S]
    ], 18);
    const gaugeHousing = markNamedPart(makeMesh('eva_pressure_gauge_r', gaugeGeo, matMetal));
    gaugeHousing.rotation.x = Math.PI * 0.5;
    gaugeHousing.position.set(sgnR * (L.bodyW * 0.30), L.bodyY - 0.105 * S, L.bodyZ + L.bodyD * 0.5 + 0.010 * S);
    packSwayPivot.add(gaugeHousing);
    mountSurfaceDecal('eva_gauge_dial_decal', gaugeHousing, matGaugeDecal, [L.rGauge * 1.68, L.rGauge * 1.68], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: packSwayPivot
    });

    // 6. Twin Articulated Gimbaled Main Thrusters (thruster_l_pivot / thruster_r_pivot)
    const nozzleProfile = [
        [0, 0],
        [L.rNozzleTop, 0],
        [L.rNozzleTop * 0.84, -L.nozzleLen * 0.24],
        [L.rNozzleExit * 0.88, -L.nozzleLen * 0.68],
        [L.rNozzleExit, -L.nozzleLen],
        [L.rNozzleExit * 0.80, -L.nozzleLen],
        [L.rNozzleTop * 0.55, -L.nozzleLen * 0.30],
        [0, -L.nozzleLen * 0.30]
    ];
    for (const side of ['l', 'r']) {
        const sgn = evalBackMountSideSign(side, 'back_mount');
        const tPivot = markNamedPart(mountPivotAtLocal(`thruster_${side}_pivot`, packSwayPivot, [sgn * L.thrusterX, L.thrusterY, L.thrusterZ], {
            role: 'thruster_gimbal', kind: 'rigid_pivot', order: 'XYZ', axes: ['x', 'z'],
            limitsDeg: { x: [-35, 35], z: side === 'l' ? [-20, 10] : [-10, 20] }
        }));
        const tOffset = makeOffsetGroup(tPivot, `thruster_${side}_offset`, {
            rot: [openAmount * 0.32, 0, sgn * openAmount * 0.12],
            pos: [0, 0, 0]
        });

        const yokeCollar = makeMesh(`eva_thruster_yoke_${side}`, makeRoundedBox(0.072 * S, 0.036 * S, 0.072 * S, 0.012 * S, 2, 2.4), matTrim);
        yokeCollar.position.set(0, 0.008 * S, 0);
        const bellMesh = markNamedPart(makeMesh(`eva_thruster_bell_${side}`, makeLatheProfile(nozzleProfile, 20), matMetal));
        const coolBand = makeMesh(`eva_thruster_band_${side}`, makeLatheProfile([
            [L.rNozzleExit * 0.82, -L.nozzleLen * 0.72],
            [L.rNozzleExit * 0.96, -L.nozzleLen * 0.72],
            [L.rNozzleExit * 0.96, -L.nozzleLen * 0.60],
            [L.rNozzleExit * 0.82, -L.nozzleLen * 0.60],
            [L.rNozzleExit * 0.82, -L.nozzleLen * 0.72]
        ], 18), matFoil);
        const throatGlow = makeMesh(`eva_thruster_glow_${side}`, makeLatheProfile([
            [0, -L.nozzleLen * 0.42], [L.rNozzleExit * 0.56, -L.nozzleLen * 0.42],
            [L.rNozzleExit * 0.56, -L.nozzleLen * 0.32], [0, -L.nozzleLen * 0.32]
        ], 14), matCore, false);

        tOffset.add(yokeCollar, bellMesh, coolBand, throatGlow);
        addSocket(`thruster_fx_${side}`, tOffset, [0, -L.nozzleLen, 0], [Math.PI, 0, 0], { accepts: ['vfx_thruster'] });
    }

    // 7. Optional Pressurized N2 Propellant Side Pods & RCS Vernier Quads (hasSidePods)
    if (hasSidePods) {
        const tankHalf = L.tankH * 0.5;
        const tankProfile = [
            [0, -tankHalf],
            [L.rTank * 0.58, -tankHalf + 0.010 * S],
            [L.rTank * 0.94, -tankHalf + 0.032 * S],
            [L.rTank, -tankHalf + 0.055 * S],
            [L.rTank, tankHalf - 0.055 * S],
            [L.rTank * 0.94, tankHalf - 0.032 * S],
            [L.rTank * 0.58, tankHalf - 0.010 * S],
            [0, tankHalf]
        ];
        for (const side of ['l', 'r']) {
            const sgn = evalBackMountSideSign(side, 'back_mount');
            const tankMesh = markNamedPart(makeMesh(`eva_n2_tank_${side}`, makeLatheProfile(tankProfile, 20), matShell));
            tankMesh.position.set(sgn * L.tankX, L.tankY, L.tankZ);
            packSwayPivot.add(tankMesh);

            for (const by of [0.08 * S, -0.08 * S]) {
                const strapRing = makeMesh(`eva_tank_band_${side}_${by > 0 ? 'top' : 'bot'}`, makeLatheProfile([
                    [L.rTank * 0.96, -0.012 * S], [L.rTank * 1.07, -0.012 * S],
                    [L.rTank * 1.07, 0.012 * S], [L.rTank * 0.96, 0.012 * S], [L.rTank * 0.96, -0.012 * S]
                ], 18), matAccent);
                strapRing.position.set(sgn * L.tankX, L.tankY + by, L.tankZ);
                packSwayPivot.add(strapRing);

                makeStrutBetween(
                    `eva_tank_strut_${side}_${by > 0 ? 'top' : 'bot'}`,
                    [sgn * (L.bodyW * 0.44), L.tankY + by, L.tankZ],
                    [sgn * (L.tankX - L.rTank * 0.4), L.tankY + by, L.tankZ],
                    0.014 * S, matMetal, { embed: 0.015 * S, parent: packSwayPivot }
                );
            }

            const rcsPod = markNamedPart(makeMesh(`eva_rcs_pod_${side}`, makeRoundedBox(0.052 * S, 0.062 * S, 0.068 * S, 0.012 * S, 2, 2.3), matTrim));
            rcsPod.position.set(sgn * (L.tankX + L.rTank * 0.48), L.tankY + tankHalf * 0.62, L.tankZ + 0.018 * S);
            const rcsLed = makeMesh(`eva_rcs_led_${side}`, makeRoundedBox(0.016 * S, 0.016 * S, 0.014 * S, 0.004 * S, 2, 2.2), matCore, false);
            rcsLed.position.set(sgn * (L.tankX + L.rTank * 0.48), L.tankY + tankHalf * 0.62, L.tankZ + 0.054 * S);
            packSwayPivot.add(rcsPod, rcsLed);
        }
    }

    // 8. Standard Sockets & Analytical Colliders
    addSocket('attach_root', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'backpack' });
    addSocket('top_stack', pouchSlideOffset, [0, 0.115 * S, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addCollider({
        name: 'col_eva_chassis', type: 'box', parentNode: packSwayPivot,
        center: [0, L.bodyY, L.bodyZ],
        halfExtents: [(hasSidePods ? L.tankX + L.rTank : L.bodyW * 0.5) + 0.015 * S, L.bodyH * 0.56, L.bodyD * 0.58],
        layer: 'equipment'
    });
    addCollider({
        name: 'col_eva_cartridge', type: 'box', parentNode: pouchSlidePivot,
        center: [0, 0.04 * S + openAmount * 0.11 * S, 0],
        halfExtents: [L.cartridgeW * 0.52, L.cartridgeH * 0.55, L.cartridgeD * 0.52],
        layer: 'equipment'
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked',
        rigMetrics: {}
    });
}