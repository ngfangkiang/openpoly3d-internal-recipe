// Asset: kayak_double_paddle | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Two-handed touring kayak double paddle with feathered dihedral blades, push-button ferrule,
// indexed dual grips, drip rings, night safety beacon, and skinned wrist lanyard.

export const meta = {
    id: 'kayak_double_paddle',
    name: 'Kayak Double Paddle',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.98, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'two_handed_optional', 'outdoor_water_tool'],
    sceneTags: ['paddle', 'kayak', 'oar', 'water_sports', 'outdoor', 'camping', 'two_handed', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        edition: { type: 'select', group: 'style', default: 'expedition', options: ['expedition', 'carbon_pro', 'cedar_craft'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        shaftLength: { type: 'number', group: 'proportion', default: 1.12, min: 0.90, max: 1.34, step: 0.06 },
        bladeWidth: { type: 'number', group: 'proportion', default: 0.21, min: 0.17, max: 0.25, step: 0.02 },
        hasDripRingsAndLeash: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.18, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Expedition Touring', values: { edition: 'expedition', accentColor: '', shaftLength: 1.12, bladeWidth: 0.21, hasDripRingsAndLeash: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Whitewater Playboat', values: { edition: 'carbon_pro', accentColor: '', shaftLength: 0.90, bladeWidth: 0.17, hasDripRingsAndLeash: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Cedar Sea Touring', values: { edition: 'cedar_craft', accentColor: '', shaftLength: 1.34, bladeWidth: 0.25, hasDripRingsAndLeash: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Night Rescue Beacon', values: { edition: 'expedition', accentColor: '#00E5FF', shaftLength: 1.16, bladeWidth: 0.22, hasDripRingsAndLeash: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Sprint Carbon Blade', values: { edition: 'carbon_pro', accentColor: '#FF9E2C', shaftLength: 1.04, bladeWidth: 0.25, hasDripRingsAndLeash: false, nightMode: false, scale: 1.04 } }
    },
    relatedAssets: ['touring_sea_kayak', 'pfd_life_vest', 'waterproof_dry_bag', 'camping_folding_lantern'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeGroup, makeOffsetGroup, makeBonePivot, mountPivotAtLocal,
        inferEquipmentRoleProfile, makeLatheProfile, makeBeveledExtrude, makeRoundedBox,
        makeTaperedTube, makeSkinnedTube, wrapRibbonOnSurface, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const edition = pick(options.edition, ['expedition', 'carbon_pro', 'cedar_craft'], 'expedition');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const shaftLength = clamp(options.shaftLength, 0.90, 1.34, 1.12);
    const bladeWidth = clamp(options.bladeWidth, 0.17, 0.25, 0.21);
    const hasDripRingsAndLeash = options.hasDripRingsAndLeash !== undefined ? Boolean(options.hasDripRingsAndLeash) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.18, 1.0);

    setAppliedOptions({ edition, accentColor, shaftLength, bladeWidth, hasDripRingsAndLeash, nightMode, scale: S });

    inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity: 'rare' });

    const PALETTES = {
        expedition: {
            blade: '#E85D2A', bladeStripe: '#FFF6E5', shaft: '#3A414A', hardware: '#D4A24C',
            grip: '#2B3038', wrap: '#1F7A8C', bumper: '#242930', drip: '#1F7A8C',
            leash: '#E85D2A', glow: '#00E5FF', bladeRough: 0.36
        },
        carbon_pro: {
            blade: '#343B46', bladeStripe: '#00C8E8', shaft: '#282E36', hardware: '#B8C4D0',
            grip: '#22262C', wrap: '#3A414A', bumper: '#1D2128', drip: '#F2B705',
            leash: '#F2B705', glow: '#FF9E2C', bladeRough: 0.32
        },
        cedar_craft: {
            blade: '#9C6B3F', bladeStripe: '#6E4726', shaft: '#82542D', hardware: '#D4A24C',
            grip: '#5A3A22', wrap: '#3B8C5A', bumper: '#4A3222', drip: '#3B8C5A',
            leash: '#C93B4B', glow: '#FF9E2C', bladeRough: 0.56
        }
    };
    const pal = PALETTES[edition] || PALETTES.expedition;
    const glowHex = resolveHex(accentColor, pal.glow);

    const halfShaft = shaftLength * 0.5 * S;
    const centerY = -0.18 * S;
    const bladeLen = 0.44 * S;
    const L = strictLayout({
        S,
        centerY,
        offhandY: -0.36 * S,
        halfShaft,
        rShaft: 0.0175 * S,
        rFerrule: 0.0265 * S,
        ferruleLen: 0.135 * S,
        rGrip: 0.0235 * S,
        gripLen: 0.21 * S,
        bladeLen,
        bladeW: bladeWidth * S,
        bladeThickX: 0.022 * S,
        hoselLen: 0.088 * S,
        rHosel: 0.026 * S,
        rDrip: 0.046 * S,
        featherRad: 0.6109,
        upperHoselY: centerY + halfShaft,
        lowerHoselY: centerY - halfShaft,
        upperTipY: centerY + halfShaft + bladeLen + 0.028 * S,
        lowerTipY: centerY - halfShaft - bladeLen - 0.028 * S
    });

    const matBlade = makeMat('mat_paddle_blade', 'primary_surface', {
        color: pal.blade, roughness: pal.bladeRough, metalness: 0.06,
        microKind: edition === 'cedar_craft' ? 'wood' : 'panel_lines'
    });
    const matShaft = makeMat('mat_paddle_shaft', 'secondary_trim', {
        color: pal.shaft, roughness: 0.44, metalness: edition === 'cedar_craft' ? 0.08 : 0.36,
        hdrMetalness: edition === 'cedar_craft' ? 0.12 : 0.70,
        microKind: edition === 'cedar_craft' ? 'wood' : 'carbon_weave'
    });
    const matHardware = makeMat('mat_paddle_hardware', 'metal_hardware', {
        color: pal.hardware, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matGrip = makeMat('mat_paddle_grip', 'secondary_trim', {
        color: pal.grip, roughness: 0.84, metalness: 0.02, microKind: 'rubber'
    });
    const matWrap = makeMat('mat_paddle_wrap', 'cloth_accent', {
        color: pal.wrap, roughness: 0.76, metalness: 0.02, microKind: 'leather'
    });
    const matBumper = makeMat('mat_paddle_bumper', 'secondary_trim', {
        color: pal.bumper, roughness: 0.72, metalness: 0.04, microKind: 'rubber'
    });
    const matDrip = makeMat('mat_paddle_drip', 'cloth_accent', {
        color: pal.drip, roughness: 0.66, metalness: 0.04, microKind: 'rubber'
    });
    const matLeash = makeMat('mat_paddle_leash', 'cloth_accent', {
        color: pal.leash, roughness: 0.80, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matBeacon = makeMat('mat_paddle_beacon', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.edition] || PALETTES.expedition;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_paddle_blade) {
            matByName.mat_paddle_blade.color.set(p.blade);
            matByName.mat_paddle_blade.roughness = p.bladeRough;
        }
        if (matByName.mat_paddle_shaft) matByName.mat_paddle_shaft.color.set(p.shaft);
        if (matByName.mat_paddle_hardware) matByName.mat_paddle_hardware.color.set(p.hardware);
        if (matByName.mat_paddle_grip) matByName.mat_paddle_grip.color.set(p.grip);
        if (matByName.mat_paddle_wrap) matByName.mat_paddle_wrap.color.set(p.wrap);
        if (matByName.mat_paddle_bumper) matByName.mat_paddle_bumper.color.set(p.bumper);
        if (matByName.mat_paddle_drip) matByName.mat_paddle_drip.color.set(p.drip);
        if (matByName.mat_paddle_leash) matByName.mat_paddle_leash.color.set(p.leash);
        if (matByName.mat_paddle_beacon) {
            matByName.mat_paddle_beacon.color.set(g);
            setDayEmissive(matByName.mat_paddle_beacon, g, 0.25);
            setNightEmissive(matByName.mat_paddle_beacon, g, 1.45);
        }
    });

    // --- 1. Main Two-Piece Shaft ---
    const shaftEmbed = 0.04 * S;
    const upperShaftGeo = makeLatheProfile([
        [0, L.centerY],
        [L.rShaft, L.centerY],
        [L.rShaft, L.upperHoselY + shaftEmbed],
        [0, L.upperHoselY + shaftEmbed]
    ], 16);
    const upperShaft = markNamedPart(makeMesh('paddle_shaft_upper', upperShaftGeo, matShaft));
    animGroup.add(upperShaft);
    upperShaftGeo.dispose();

    const lowerShaftGeo = makeLatheProfile([
        [0, L.lowerHoselY - shaftEmbed],
        [L.rShaft, L.lowerHoselY - shaftEmbed],
        [L.rShaft, L.centerY],
        [0, L.centerY]
    ], 16);
    const lowerShaft = markNamedPart(makeMesh('paddle_shaft_lower', lowerShaftGeo, matShaft));
    animGroup.add(lowerShaft);
    lowerShaftGeo.dispose();

    // --- 2. Center Push-Button Coupling Ferrule ---
    const fHalf = L.ferruleLen * 0.5;
    const ferruleGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -fHalf],
        [L.rFerrule * 0.84, -fHalf],
        [L.rFerrule, -fHalf + 0.012 * S],
        [L.rFerrule * 1.04, -0.018 * S],
        [L.rFerrule * 1.04, 0.018 * S],
        [L.rFerrule, fHalf - 0.012 * S],
        [L.rFerrule * 0.84, fHalf],
        [0, fHalf]
    ], 18), 0.10);
    const ferruleMesh = markNamedPart(makeMesh('paddle_ferrule_sleeve', ferruleGeo, matHardware));
    ferruleMesh.position.set(0, L.centerY, 0);
    animGroup.add(ferruleMesh);
    ferruleGeo.dispose();

    const fRingGeo = makeLatheProfile([
        [0, -0.011 * S],
        [L.rFerrule * 1.12, -0.011 * S],
        [L.rFerrule * 1.16, 0],
        [L.rFerrule * 1.12, 0.011 * S],
        [0, 0.011 * S]
    ], 16);
    for (const [idx, sy] of [-1, 1].entries()) {
        const ring = makeMesh(`paddle_ferrule_ring_${idx === 0 ? 'bot' : 'top'}`, fRingGeo, matBumper);
        ring.position.set(0, L.centerY + sy * (fHalf - 0.008 * S), 0);
        animGroup.add(ring);
    }
    fRingGeo.dispose();

    const btnHousingGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.036 * S, 0.026 * S, 0.006 * S, 2, 2.4));
    const btnHousing = markNamedPart(makeMesh('paddle_ferrule_btn_housing', btnHousingGeo, matBumper));
    btnHousing.position.set(L.rFerrule * 0.86, L.centerY, 0);
    animGroup.add(btnHousing);
    btnHousingGeo.dispose();

    const btnPinGeo = makeLatheProfile([
        [0, 0],
        [0.0085 * S, 0],
        [0.0085 * S, 0.014 * S],
        [0.0065 * S, 0.018 * S],
        [0, 0.019 * S]
    ], 12);
    const btnPin = markNamedPart(makeMesh('paddle_ferrule_push_pin', btnPinGeo, matHardware));
    btnPin.rotation.z = -Math.PI * 0.5;
    btnPin.position.set(L.rFerrule * 0.92, L.centerY, 0);
    animGroup.add(btnPin);
    btnPinGeo.dispose();

    const ferruleDialMat = makeCanvasDecal('mat_ferrule_index_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#242930';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#D4A24C';
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(8, 8, w - 16, h - 16);
        ctx2d.fillStyle = '#FFF6E5';
        ctx2d.font = 'bold 42px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('35° R', w * 0.5, h * 0.42, w * 0.80);
        ctx2d.fillStyle = glowHex;
        ctx2d.fillRect(w * 0.22, h * 0.68, w * 0.56, h * 0.12);
    }, { width: 256, height: 128, roughness: 0.34, metalness: 0.25 });
    mountSurfaceDecal('paddle_ferrule_scale_decal', ferruleMesh, ferruleDialMat, [0.036 * S, 0.022 * S], {
        face: '+z', surfaceOffset: 0.0045 * S, conformToSurface: 'auto', parent: animGroup
    });

    // --- 3. Night-Safe LED Beacon Collar (core_pivot) ---
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.centerY + fHalf + 0.014 * S, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const beaconLensGeo = makeLatheProfile([
        [0, -0.011 * S],
        [L.rFerrule * 0.94, -0.011 * S],
        [L.rFerrule * 1.02, 0],
        [L.rFerrule * 0.94, 0.011 * S],
        [0, 0.011 * S]
    ], 16);
    corePivot.add(makeMesh('paddle_beacon_lens', beaconLensGeo, matBeacon, false));
    beaconLensGeo.dispose();

    // --- 4. Dual Ergonomic Indexed Grips (Primary at y = 0, Offhand at y = -0.36 * S) ---
    const gHalf = L.gripLen * 0.5;
    const gripBodyGeo = makeLatheProfile([
        [0, -gHalf],
        [L.rGrip * 0.86, -gHalf],
        [L.rGrip * 0.98, -gHalf * 0.68],
        [L.rGrip * 1.06, 0],
        [L.rGrip * 0.98, gHalf * 0.68],
        [L.rGrip * 0.86, gHalf],
        [0, gHalf]
    ], 16);
    const gripCollarGeo = makeLatheProfile([
        [0, -0.009 * S],
        [L.rGrip * 1.04, -0.009 * S],
        [L.rGrip * 1.08, 0],
        [L.rGrip * 1.04, 0.009 * S],
        [0, 0.009 * S]
    ], 16);
    const gripWrapGeo = wrapRibbonOnSurface(
        (y) => {
            const u = Math.abs(y) / Math.max(gHalf, 1e-4);
            return L.rGrip * (1.06 - 0.10 * u * u);
        },
        -gHalf * 0.78, gHalf * 0.78,
        { turns: 4.5, samples: 44, thickness: 0.0045 * S, width: 0.015 * S, embed: 0.0012 * S, profile: 'strap' }
    );

    const gripConfigs = [
        { tag: 'primary', y: 0 },
        { tag: 'offhand', y: L.offhandY }
    ];
    for (const cfg of gripConfigs) {
        const gMesh = markNamedPart(makeMesh(`paddle_grip_${cfg.tag}`, gripBodyGeo, matGrip));
        gMesh.position.set(0, cfg.y, 0);
        animGroup.add(gMesh);

        const wMesh = makeMesh(`paddle_grip_wrap_${cfg.tag}`, gripWrapGeo, matWrap);
        wMesh.position.set(0, cfg.y, 0);
        animGroup.add(wMesh);

        for (const [ci, sy] of [-1, 1].entries()) {
            const col = makeMesh(`paddle_grip_collar_${cfg.tag}_${ci === 0 ? 'bot' : 'top'}`, gripCollarGeo, matHardware);
            col.position.set(0, cfg.y + sy * (gHalf - 0.005 * S), 0);
            animGroup.add(col);
        }
    }
    gripBodyGeo.dispose();
    gripCollarGeo.dispose();
    gripWrapGeo.dispose();

    const indexRidgeGeo = makeRoundedBox(0.012 * S, L.gripLen * 0.72, 0.011 * S, 0.004 * S, 2, 2.4);
    const indexRidge = makeMesh('paddle_grip_index_ridge', indexRidgeGeo, matBumper);
    indexRidge.position.set(0, 0, L.rGrip * 0.90);
    animGroup.add(indexRidge);
    indexRidgeGeo.dispose();

    // --- 5. Sculpted Dihedral Blades (+Y Upper & -Y Lower Feathered 35°) ---
    const bladeDecalMat = makeCanvasDecal('mat_paddle_blade_decal', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.fillStyle = pal.bladeStripe;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.14, h * 0.36);
        ctx2d.lineTo(w * 0.50, h * 0.16);
        ctx2d.lineTo(w * 0.86, h * 0.36);
        ctx2d.lineTo(w * 0.86, h * 0.48);
        ctx2d.lineTo(w * 0.50, h * 0.28);
        ctx2d.lineTo(w * 0.14, h * 0.48);
        ctx2d.closePath();
        ctx2d.fill();

        ctx2d.fillStyle = glowHex;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.22, h * 0.58);
        ctx2d.lineTo(w * 0.50, h * 0.43);
        ctx2d.lineTo(w * 0.78, h * 0.58);
        ctx2d.lineTo(w * 0.78, h * 0.67);
        ctx2d.lineTo(w * 0.50, h * 0.52);
        ctx2d.lineTo(w * 0.22, h * 0.67);
        ctx2d.closePath();
        ctx2d.fill();

        ctx2d.fillStyle = '#242930';
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('HYDRO-X', w * 0.5, h * 0.82, w * 0.76);
    }, { width: 512, height: 512, roughness: 0.28, metalness: 0.15, transparent: true, alphaTest: 0.35 });

    const hw = L.bladeW * 0.5;
    const bl = L.bladeLen;
    const bladeContour = [
        [-0.026 * S, 0.0],
        [-hw * 0.58, bl * 0.22],
        [-hw * 0.96, bl * 0.54],
        [-hw * 0.98, bl * 0.80],
        [-hw * 0.62, bl * 0.97],
        [0.0, bl],
        [hw * 0.58, bl * 0.96],
        [hw * 0.94, bl * 0.76],
        [hw * 0.88, bl * 0.46],
        [hw * 0.52, bl * 0.18],
        [0.026 * S, 0.0]
    ];
    const bladeCoreGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(bladeContour, L.bladeThickX, 0.008 * S, {
        axis: 'x', cornerRadius: 0.022 * S, bevelSegments: 2
    }), 0.14);

    const tipBumperGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-hw * 0.74, bl * 0.90],
        [-hw * 0.64, bl * 0.99],
        [0.0, bl + 0.024 * S],
        [hw * 0.60, bl * 0.98],
        [hw * 0.72, bl * 0.89],
        [hw * 0.46, bl * 0.93],
        [0.0, bl * 0.95],
        [-hw * 0.48, bl * 0.94]
    ], L.bladeThickX * 1.24, 0.006 * S, {
        axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 2
    }), 0.12);

    const hoselGeo = makeLatheProfile([
        [0, -0.022 * S],
        [L.rShaft * 1.18, -0.022 * S],
        [L.rHosel * 0.96, 0.014 * S],
        [L.rHosel * 1.06, L.hoselLen * 0.55],
        [L.rHosel * 0.82, L.hoselLen],
        [0, L.hoselLen]
    ], 16);

    const spineFrontGeo = makeTaperedTube([
        [L.bladeThickX * 0.34, 0.015 * S, 0],
        [L.bladeThickX * 0.62, bl * 0.24, 0],
        [L.bladeThickX * 0.52, bl * 0.56, 0],
        [L.bladeThickX * 0.26, bl * 0.84, 0]
    ], [0.016 * S, 0.014 * S, 0.010 * S, 0.005 * S], 14, 10, { profile: 'd_trim', normalHint: [1, 0, 0] });

    const spineBackGeo = makeTaperedTube([
        [-L.bladeThickX * 0.34, 0.015 * S, 0],
        [-L.bladeThickX * 0.62, bl * 0.24, 0],
        [-L.bladeThickX * 0.52, bl * 0.56, 0],
        [-L.bladeThickX * 0.26, bl * 0.84, 0]
    ], [0.016 * S, 0.014 * S, 0.010 * S, 0.005 * S], 14, 10, { profile: 'd_trim', normalHint: [-1, 0, 0] });

    const rivetGeo = new THREE.SphereGeometry(0.0065 * S, 8, 6);

    const bladeEnds = [
        { tag: 'upper', y: L.upperHoselY, rotZ: 0, rotY: 0 },
        { tag: 'lower', y: L.lowerHoselY, rotZ: Math.PI, rotY: L.featherRad }
    ];

    for (const end of bladeEnds) {
        const endAnchor = makeGroup(`blade_${end.tag}_anchor`);
        endAnchor.position.set(0, end.y, 0);
        animGroup.add(endAnchor);

        const bladeOffset = makeOffsetGroup(endAnchor, `blade_${end.tag}_offset`, {
            rot: [0, end.rotY, end.rotZ],
            pos: [0, 0, 0]
        });

        const hosel = markNamedPart(makeMesh(`blade_${end.tag}_hosel`, hoselGeo, matBumper));
        bladeOffset.add(hosel);

        const bladeCore = markNamedPart(makeMesh(`blade_${end.tag}_core`, bladeCoreGeo, matBlade));
        bladeOffset.add(bladeCore);

        const spineF = makeMesh(`blade_${end.tag}_spine_front`, spineFrontGeo, matShaft);
        bladeOffset.add(spineF);

        const spineB = makeMesh(`blade_${end.tag}_spine_back`, spineBackGeo, matShaft);
        bladeOffset.add(spineB);

        const bumper = markNamedPart(makeMesh(`blade_${end.tag}_tip_bumper`, tipBumperGeo, matBumper));
        bladeOffset.add(bumper);

        for (const [ri, sz] of [-1, 1].entries()) {
            const riv = makeMesh(`blade_${end.tag}_rivet_${ri}`, rivetGeo, matHardware);
            riv.position.set(0, 0.022 * S, sz * (L.rHosel * 0.94));
            bladeOffset.add(riv);
        }

        mountSurfaceDecal(`blade_${end.tag}_decal_front`, bladeCore, bladeDecalMat, [L.bladeW * 0.72, L.bladeLen * 0.42], {
            face: '+x', surfaceOffset: 0.0045 * S, offsetUV: [0, 0.05 * S], conformToSurface: 'auto', parent: bladeOffset
        });
        mountSurfaceDecal(`blade_${end.tag}_decal_back`, bladeCore, bladeDecalMat, [L.bladeW * 0.72, L.bladeLen * 0.42], {
            face: '-x', surfaceOffset: 0.0045 * S, offsetUV: [0, 0.05 * S], conformToSurface: 'auto', parent: bladeOffset
        });
    }

    bladeCoreGeo.dispose();
    tipBumperGeo.dispose();
    hoselGeo.dispose();
    spineFrontGeo.dispose();
    spineBackGeo.dispose();
    rivetGeo.dispose();

    // --- 6. Structure Toggle: Sculpted Drip Rings + Leash Shackle & Skinned Safety Tether ---
    if (hasDripRingsAndLeash) {
        const dripGeo = makeLatheProfile([
            [0, -0.018 * S],
            [L.rShaft * 1.24, -0.018 * S],
            [L.rDrip * 0.92, -0.010 * S],
            [L.rDrip, 0.0],
            [L.rDrip * 0.86, 0.009 * S],
            [L.rDrip * 0.94, 0.015 * S],
            [L.rShaft * 1.24, 0.018 * S],
            [0, 0.018 * S]
        ], 18);
        const dripUpper = markNamedPart(makeMesh('paddle_drip_ring_upper', dripGeo, matDrip));
        dripUpper.position.set(0, L.upperHoselY - 0.068 * S, 0);
        animGroup.add(dripUpper);

        const dripLower = markNamedPart(makeMesh('paddle_drip_ring_lower', dripGeo, matDrip));
        dripLower.rotation.z = Math.PI;
        dripLower.position.set(0, L.lowerHoselY + 0.068 * S, 0);
        animGroup.add(dripLower);
        dripGeo.dispose();

        const leashY = L.centerY - fHalf - 0.022 * S;
        const leashCollarGeo = makeLatheProfile([
            [0, -0.012 * S],
            [L.rShaft * 1.38, -0.012 * S],
            [L.rShaft * 1.44, 0],
            [L.rShaft * 1.38, 0.012 * S],
            [0, 0.012 * S]
        ], 14);
        const leashCollar = markNamedPart(makeMesh('paddle_leash_collar', leashCollarGeo, matBumper));
        leashCollar.position.set(0, leashY, 0);
        animGroup.add(leashCollar);
        leashCollarGeo.dispose();

        const shackleGeo = new THREE.TorusGeometry(0.016 * S, 0.0045 * S, 6, 12);
        const shackle = makeMesh('paddle_leash_shackle', shackleGeo, matHardware);
        shackle.rotation.y = Math.PI * 0.5;
        shackle.position.set(0, leashY, -(L.rShaft * 1.42 + 0.008 * S));
        animGroup.add(shackle);
        shackleGeo.dispose();

        const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, leashY - 0.010 * S, -(L.rShaft * 1.42 + 0.016 * S)], {
            role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-45, 45], z: [-45, 45] }
        }));
        const leashRig = makeSkinnedTube('paddle_safety_leash', [
            [0, 0, 0],
            [0.010 * S, -0.055 * S, -0.022 * S],
            [-0.008 * S, -0.105 * S, -0.018 * S],
            [0.004 * S, -0.148 * S, -0.010 * S]
        ], [0.0075 * S, 0.0085 * S, 0.0095 * S, 0.0065 * S], matLeash, {
            boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'round'
        });
        for (const b of leashRig.bones) {
            registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
        }
    }

    // --- 7. Sockets & Analytical Collider ---
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('grip_offhand', animGroup, [0, L.offhandY, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', animGroup, [0, L.upperTipY, 0], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_paddle_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}