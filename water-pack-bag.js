// Asset: water_pack_bag | Pack: wearables_accessory_pack | OpenPoly3D V1.0 Recipe
// Tactical Hydration Water Pack Bag — Host-Envelope-Aware Back-Mount Wearable with Articulated Flap Lid & Drink Hose

export const meta = {
    id: 'water_pack_bag',
    name: 'Tactical Hydration Water Pack Bag',
    pack: 'wearables_accessory_pack',
    archetype: 'wearable_accessory',
    rigClass: 'hinge_mechanism',
    pivot: 'attach-point',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.42, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_back', 'openable_flap', 'hydration_system'],
    sceneTags: ['backpack', 'hydration', 'water_pack', 'outdoor', 'wearable', 'back_mount'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 35, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'trail_ranger', options: ['trail_ranger', 'cobalt_alpine', 'desert_tactical'] },
        strapMode: { type: 'select', group: 'structure', default: 'worn', options: ['worn', 'tucked'] },
        capacityRatio: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        hasSideCanteen: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Trail Ranger Worn', values: { colorway: 'trail_ranger', strapMode: 'worn', capacityRatio: 1.0, openAmount: 0.0, hasSideCanteen: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Tucked', values: { colorway: 'cobalt_alpine', strapMode: 'tucked', capacityRatio: 0.8, openAmount: 0.0, hasSideCanteen: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Expedition Full Load', values: { colorway: 'desert_tactical', strapMode: 'worn', capacityRatio: 1.25, openAmount: 0.2, hasSideCanteen: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Night Trail Open', values: { colorway: 'cobalt_alpine', strapMode: 'worn', capacityRatio: 1.05, openAmount: 0.6, hasSideCanteen: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Desert Open Stash', values: { colorway: 'desert_tactical', strapMode: 'tucked', capacityRatio: 1.15, openAmount: 0.8, hasSideCanteen: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['trail_compass_pouch', 'insulated_trail_canteen', 'ranger_field_cap', 'camping_bedroll_pack'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, strictLayout,
        makeMat, makeMesh, makeGroup, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeTaperedTube, makeLatheProfile,
        makeCanvasDecal, mountSurfaceDecal,
        inferEquipmentRoleProfile, evalWearableClearance, makeTorsoConformedStrap,
        registerStyleUpdater, markNamedPart, addSocket, addCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['trail_ranger', 'cobalt_alpine', 'desert_tactical'], 'trail_ranger');
    const strapMode = pick(options.strapMode, ['worn', 'tucked'], 'worn');
    const capacityRatio = clamp(options.capacityRatio, 0.8, 1.25, 1.0);
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const hasSideCanteen = options.hasSideCanteen !== undefined ? Boolean(options.hasSideCanteen) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, strapMode, capacityRatio, openAmount, hasSideCanteen, nightMode, scale: S });

    const PALETTES = {
        trail_ranger: { fabric: '#3B8C5A', trim: '#2E333B', strap: '#5A3A22', hardware: '#D4A24C', water: '#2BC4E8', beacon: '#FF9E2C', cord: '#E2C285' },
        cobalt_alpine: { fabric: '#2F6FD6', trim: '#2A313C', strap: '#3A414A', hardware: '#B8C4D0', water: '#38E0FF', beacon: '#00E5FF', cord: '#FFF6E5' },
        desert_tactical: { fabric: '#C4A06A', trim: '#3E362E', strap: '#6E4726', hardware: '#4C545E', water: '#24B8D8', beacon: '#FF9E2C', cord: '#D4A24C' }
    };
    const pal = PALETTES[colorway] || PALETTES.trail_ranger;

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const clr = evalWearableClearance('backpack', {
        pauldronsTier: roleProfile.recommendedPauldronsTier,
        buildWidth: roleProfile.hostBuildWidth,
        fitClearance: 1.0
    });

    const L = strictLayout({
        S,
        backPadW: 0.25 * S,
        backPadH: 0.36 * S * (0.92 + 0.08 * capacityRatio),
        backPadD: 0.026 * S,
        swayY: 0.14 * S * (0.94 + 0.06 * capacityRatio),
        swayZ: Math.max(0.024 * S, (clr.backClearZ || 0.018) * S + 0.012 * S),
        packW: 0.27 * S * (0.92 + 0.08 * capacityRatio),
        packH: 0.39 * S * (0.88 + 0.12 * capacityRatio),
        packD: 0.135 * S * capacityRatio,
        flapThick: 0.028 * S,
        flapD: 0.145 * S * capacityRatio,
        rHose: 0.0095 * S,
        rCanteen: 0.036 * S,
        canteenH: 0.155 * S,
        rGauge: 0.024 * S,
        rCap: 0.026 * S,
        torsoHalfW: (clr.torsoHalfW || 0.155) * S,
        shoulderBridgeY: (clr.shoulderBridgeY || 0.21) * S
    });

    const matFabric = makeMat('mat_pack_fabric', 'primary_surface', {
        color: pal.fabric, roughness: 0.78, metalness: 0.03, microKind: 'cloth_fold', weathering: 'subtle'
    });
    const matTrim = makeMat('mat_pack_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.88, metalness: 0.02, microKind: 'rubber', weathering: 'subtle'
    });
    const matStrap = makeMat('mat_strap_webbing', 'cloth_accent', {
        color: pal.strap, roughness: 0.72, metalness: 0.03, microKind: 'leather'
    });
    const matCord = makeMat('mat_bungee_cord', 'cloth_accent', {
        color: pal.cord, roughness: 0.76, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matHardware = makeMat('mat_pack_hardware', 'metal_hardware', {
        color: pal.hardware, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matWater = makeMat('mat_water_liquid', 'primary_surface', {
        color: pal.water, roughness: 0.14, metalness: 0.08,
        emissive: pal.water, emissiveIntensity: nightMode ? 0.35 : 0.06,
        dayEmissive: pal.water, dayEmissiveIntensity: 0.06, nightEmissive: pal.water, nightEmissiveIntensity: 0.35
    });
    const matGlass = makeMat('mat_viewport_glass', 'glass_clear', {
        color: '#BCEEFF', roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.32, depthWrite: false, side: THREE.FrontSide
    });
    const matBeacon = makeMat('mat_beacon_led', 'emissive_core', {
        color: pal.beacon, roughness: 0.14, metalness: 0.10,
        emissive: pal.beacon, emissiveIntensity: nightMode ? 1.45 : 0.20,
        dayEmissive: pal.beacon, dayEmissiveIntensity: 0.20, nightEmissive: pal.beacon, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const matDecalCrest = makeCanvasDecal('mat_decal_crest', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#1E252E';
        ctx.beginPath();
        ctx.roundRect(24, 24, w - 48, h - 48, 36);
        ctx.fill();
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 10;
        ctx.stroke();
        ctx.fillStyle = '#2BC4E8';
        ctx.beginPath();
        ctx.moveTo(w * 0.5, 62);
        ctx.bezierCurveTo(w * 0.66, 128, w * 0.66, 178, w * 0.5, 190);
        ctx.bezierCurveTo(w * 0.34, 178, w * 0.34, 128, w * 0.5, 62);
        ctx.fill();
        ctx.fillStyle = '#FFF6E5';
        ctx.font = 'bold 34px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('H2O PACK', w * 0.5, 224, w - 80);
    }, { width: 256, height: 256, roughness: 0.42, metalness: 0.08 });

    const matDecalScale = makeCanvasDecal('mat_decal_scale', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = 'rgba(22, 28, 36, 0.85)';
        ctx.fillRect(8, 8, w - 16, h - 16);
        ctx.strokeStyle = '#38E0FF';
        ctx.lineWidth = 4;
        const labels = ['3.0L', '2.0L', '1.0L', '0.5L'];
        for (let i = 0; i < 4; i++) {
            const y = 44 + i * 56;
            ctx.beginPath();
            ctx.moveTo(18, y);
            ctx.lineTo(54, y);
            ctx.stroke();
            ctx.fillStyle = '#EEF5FB';
            ctx.font = 'bold 24px sans-serif';
            ctx.textAlign = 'left';
            ctx.fillText(labels[i], 62, y + 8, w - 76);
        }
    }, { width: 160, height: 256, roughness: 0.36, metalness: 0.06, emissive: '#1D6B82', dayEmissive: '#0B2430', dayEmissiveIntensity: 0.08, nightEmissive: '#38E0FF', nightEmissiveIntensity: 0.65 });

    const matDecalGauge = makeCanvasDecal('mat_decal_gauge', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx.fillStyle = '#182028';
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.46, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#B8C4D0';
        ctx.lineWidth = 10;
        ctx.stroke();
        ctx.strokeStyle = '#2BC4E8';
        ctx.lineWidth = 8;
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.34, Math.PI * 0.75, Math.PI * 1.95);
        ctx.stroke();
        ctx.strokeStyle = '#FF9E2C';
        ctx.lineWidth = 7;
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(cx + w * 0.22, cy - h * 0.18);
        ctx.stroke();
        ctx.fillStyle = '#EEF5FB';
        ctx.font = 'bold 28px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('PSI', cx, cy + 54, w * 0.55);
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.22, metalness: 0.12 });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.trail_ranger;
        if (matByName.mat_pack_fabric) matByName.mat_pack_fabric.color.set(p.fabric);
        if (matByName.mat_pack_trim) matByName.mat_pack_trim.color.set(p.trim);
        if (matByName.mat_strap_webbing) matByName.mat_strap_webbing.color.set(p.strap);
        if (matByName.mat_bungee_cord) matByName.mat_bungee_cord.color.set(p.cord);
        if (matByName.mat_pack_hardware) matByName.mat_pack_hardware.color.set(p.hardware);
        if (matByName.mat_water_liquid) {
            matByName.mat_water_liquid.color.set(p.water);
            setDayEmissive(matByName.mat_water_liquid, p.water, 0.06);
            setNightEmissive(matByName.mat_water_liquid, p.water, 0.35);
        }
        if (matByName.mat_beacon_led) {
            matByName.mat_beacon_led.color.set(p.beacon);
            setDayEmissive(matByName.mat_beacon_led, p.beacon, 0.20);
            setNightEmissive(matByName.mat_beacon_led, p.beacon, 1.45);
        }
    });

    // 1. Back-Mount Ergonomic Air-Mesh Pad & Straps (on animGroup, z = 0 facing -Z)
    const backPad = markNamedPart(makeMesh('back_mount_pad', makeRoundedBox(L.backPadW, L.backPadH, L.backPadD, 0.011 * S, 2, 2.4), matTrim));
    backPad.position.set(0, 0, L.backPadD * 0.5);
    animGroup.add(backPad);

    for (const [idx, cy] of [L.backPadH * 0.26, -L.backPadH * 0.26].entries()) {
        const cushion = makeMesh(`back_air_cushion_${idx + 1}`, makeRoundedBox(L.backPadW * 0.84, L.backPadH * 0.32, 0.014 * S, 0.006 * S, 2, 2.5), matStrap);
        cushion.position.set(0, cy, 0.006 * S);
        animGroup.add(cushion);
    }

    for (const [idx, sx] of [-1, 1].entries()) {
        const tag = idx === 0 ? 'l' : 'r';
        const anchorBracket = makeMesh(`strap_anchor_upper_${tag}`, makeRoundedBox(0.044 * S, 0.026 * S, 0.020 * S, 0.007 * S, 2, 2.3), matHardware);
        anchorBracket.position.set(sx * L.backPadW * 0.34, L.backPadH * 0.40, L.backPadD * 0.65);
        animGroup.add(anchorBracket);

        const lowerAnchor = makeMesh(`strap_anchor_lower_${tag}`, makeRoundedBox(0.036 * S, 0.022 * S, 0.018 * S, 0.006 * S, 2, 2.3), matHardware);
        lowerAnchor.position.set(sx * L.backPadW * 0.42, -L.backPadH * 0.36, L.backPadD * 0.60);
        animGroup.add(lowerAnchor);

        if (strapMode === 'worn') {
            const startPt = [sx * L.backPadW * 0.34, L.backPadH * 0.38, L.backPadD * 0.5];
            const endPt = [sx * L.backPadW * 0.42, -L.backPadH * 0.36, L.backPadD * 0.5];
            const strapGeo = makeTorsoConformedStrap(clr, startPt, endPt, {
                mode: 'over_shoulder',
                strapWidth: 0.042 * S,
                strapThick: 0.012 * S,
                inBackMountSpace: true
            });
            const strapMesh = markNamedPart(makeMesh(`shoulder_strap_${tag}`, strapGeo, matStrap));
            animGroup.add(strapMesh);
        } else {
            const tuckedLoop = makeMesh(`strap_tucked_${tag}`, makeTaperedTube([
                [sx * L.backPadW * 0.34, L.backPadH * 0.38, L.backPadD * 0.72],
                [sx * L.backPadW * 0.45, L.backPadH * 0.08, L.backPadD * 0.88],
                [sx * L.backPadW * 0.44, -L.backPadH * 0.16, L.backPadD * 0.85],
                [sx * L.backPadW * 0.42, -L.backPadH * 0.36, L.backPadD * 0.66]
            ], [0.015 * S, 0.016 * S, 0.016 * S, 0.014 * S], 12, 8, { profile: 'strap', aspect: 0.45 }), matStrap);
            animGroup.add(tuckedLoop);
        }
    }

    if (strapMode === 'worn') {
        const chestZ = -(clr.torsoDepth || 0.24) * S - 0.016 * S;
        const sternumStrap = makeMesh('sternum_cross_strap', makeTorsoConformedStrap(clr, [-L.torsoHalfW * 0.52, L.backPadH * 0.08, chestZ], [L.torsoHalfW * 0.52, L.backPadH * 0.08, chestZ], {
            mode: 'cross_chest', strapWidth: 0.024 * S, strapThick: 0.008 * S, inBackMountSpace: true
        }), matTrim);
        const sternumBuckle = makeMesh('sternum_buckle', makeRoundedBox(0.036 * S, 0.028 * S, 0.014 * S, 0.005 * S, 2, 2.3), matHardware);
        sternumBuckle.position.set(0, L.backPadH * 0.08, chestZ - 0.006 * S);
        animGroup.add(sternumStrap, sternumBuckle);
    }

    // 2. Main Articulated Pack Body under pack_sway_pivot (strict -4 deg X cap)
    const packSwayPivot = markNamedPart(mountPivotAtLocal('pack_sway_pivot', animGroup, [0, L.swayY, L.swayZ], {
        role: 'pack_sway', kind: 'rigid_pivot', order: 'XYZ', axes: ['x', 'z'],
        limitsDeg: { x: [-4, 14], z: [-5, 5] }
    }));

    const bodyCenterY = -L.swayY;
    const bodyCenterZ = L.packD * 0.5;

    const mainShell = markNamedPart(makeMesh('pack_main_shell', makeRoundedBox(L.packW, L.packH * 0.86, L.packD, 0.026 * S, 3, 2.45, 0.92), matFabric));
    mainShell.position.set(0, bodyCenterY - L.packH * 0.04, bodyCenterZ);
    packSwayPivot.add(mainShell);

    const lowerBaseBoot = markNamedPart(makeMesh('pack_bottom_boot', makeRoundedBox(L.packW * 1.03, L.packH * 0.22, L.packD * 1.03, 0.022 * S, 2, 2.35), matTrim));
    lowerBaseBoot.position.set(0, bodyCenterY - L.packH * 0.39, bodyCenterZ);
    packSwayPivot.add(lowerBaseBoot);

    // Recessed Top Bladder Bay (visible when flap_lid_pivot opens)
    const topRimY = bodyCenterY + L.packH * 0.39;
    const bladderBay = markNamedPart(makeMesh('bladder_recess_bay', makeRecessedPanel(L.packW * 0.86, 0.052 * S, L.packD * 0.82, 0.018 * S, 0.036 * S, 0.006 * S, { upAxis: '+y' }), matTrim));
    bladderBay.position.set(0, topRimY - 0.014 * S, bodyCenterZ);
    packSwayPivot.add(bladderBay);

    const innerBladder = makeMesh('hydration_bladder_top', makeRoundedBox(L.packW * 0.66, 0.024 * S, L.packD * 0.58, 0.009 * S, 2, 2.5), matWater);
    innerBladder.position.set(0, topRimY - 0.012 * S, bodyCenterZ);
    packSwayPivot.add(innerBladder);

    const fillCapGeo = makeLatheProfile([
        [0, 0], [L.rCap * 0.85, 0], [L.rCap * 0.85, 0.010 * S],
        [L.rCap, 0.012 * S], [L.rCap, 0.026 * S], [L.rCap * 0.82, 0.030 * S], [0, 0.030 * S]
    ], 16);
    const fillCap = markNamedPart(makeMesh('bladder_fill_cap', fillCapGeo, matHardware));
    fillCap.position.set(-L.packW * 0.14, topRimY - 0.004 * S, bodyCenterZ);
    packSwayPivot.add(fillCap);

    // 3. Outer +Z Hydration Level Viewport Window & Front Bungee Cargo Webbing
    const frontFaceZ = L.packD;
    const windowFrame = markNamedPart(makeMesh('water_level_frame', makeRecessedPanel(0.088 * S, L.packH * 0.44, 0.022 * S, 0.012 * S, 0.014 * S, 0.005 * S, { upAxis: '+z' }), matTrim));
    windowFrame.position.set(-L.packW * 0.18, bodyCenterY + L.packH * 0.03, frontFaceZ + 0.004 * S);
    packSwayPivot.add(windowFrame);

    const waterColumn = makeMesh('water_level_column', makeRoundedBox(0.056 * S, L.packH * 0.34, 0.012 * S, 0.005 * S, 2, 2.4), matWater);
    waterColumn.position.set(-L.packW * 0.18, bodyCenterY + L.packH * 0.00, frontFaceZ + 0.003 * S);
    packSwayPivot.add(waterColumn);

    const viewportGlass = makeMesh('water_viewport_glass', makeRoundedBox(0.062 * S, L.packH * 0.38, 0.006 * S, 0.002 * S, 2, 2.2), matGlass, false);
    viewportGlass.position.set(-L.packW * 0.18, bodyCenterY + L.packH * 0.03, frontFaceZ + 0.012 * S);
    packSwayPivot.add(viewportGlass);

    const scalePlate = makeMesh('water_scale_plate', makeRoundedBox(0.044 * S, L.packH * 0.36, 0.012 * S, 0.004 * S, 2, 2.3), matTrim);
    scalePlate.position.set(L.packW * 0.06, bodyCenterY + L.packH * 0.03, frontFaceZ + 0.003 * S);
    packSwayPivot.add(scalePlate);
    mountSurfaceDecal('decal_water_scale', scalePlate, matDecalScale, [0.038 * S, L.packH * 0.32], {
        face: '+z', shape: 'rect', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: packSwayPivot
    });

    // Lower Front Bungee Cargo Pocket & Criss-Cross Shock Cord
    const lowerPocket = markNamedPart(makeMesh('front_cargo_pocket', makeRoundedBox(L.packW * 0.78, L.packH * 0.24, 0.034 * S, 0.012 * S, 2, 2.4), matFabric));
    lowerPocket.position.set(0, bodyCenterY - L.packH * 0.24, frontFaceZ + 0.009 * S);
    packSwayPivot.add(lowerPocket);

    const cordZ = frontFaceZ + 0.030 * S;
    const cordLoopA = makeMesh('bungee_cord_a', makeTaperedTube([
        [-L.packW * 0.32, bodyCenterY - L.packH * 0.16, cordZ - 0.004 * S],
        [L.packW * 0.32, bodyCenterY - L.packH * 0.31, cordZ],
        [-L.packW * 0.32, bodyCenterY - L.packH * 0.31, cordZ - 0.004 * S]
    ], 0.0045 * S, 12, 6), matCord);
    const cordLoopB = makeMesh('bungee_cord_b', makeTaperedTube([
        [L.packW * 0.32, bodyCenterY - L.packH * 0.16, cordZ - 0.004 * S],
        [-L.packW * 0.32, bodyCenterY - L.packH * 0.31, cordZ + 0.003 * S]
    ], 0.0045 * S, 10, 6), matCord);
    const cordToggle = makeMesh('bungee_cord_toggle', makeRoundedBox(0.022 * S, 0.018 * S, 0.016 * S, 0.005 * S, 2, 2.3), matHardware);
    cordToggle.position.set(0, bodyCenterY - L.packH * 0.235, cordZ + 0.004 * S);
    packSwayPivot.add(cordLoopA, cordLoopB, cordToggle);

    // 4. Signature Hydration Drinking Hose & Bite Valve (Right +X Side Routing)
    const hoseGrommet = makeMesh('hose_exit_grommet', makeLatheProfile([
        [0, 0], [0.018 * S, 0], [0.018 * S, 0.012 * S], [0.013 * S, 0.018 * S], [0, 0.018 * S]
    ], 12), matTrim);
    hoseGrommet.rotation.z = -Math.PI * 0.5;
    hoseGrommet.position.set(L.packW * 0.48, topRimY - 0.045 * S, bodyCenterZ + 0.012 * S);
    packSwayPivot.add(hoseGrommet);

    const hosePts = strapMode === 'worn' ? [
        [L.packW * 0.46, topRimY - 0.045 * S, bodyCenterZ + 0.012 * S],
        [L.packW * 0.57, topRimY + 0.015 * S, bodyCenterZ - 0.020 * S],
        [L.packW * 0.55, topRimY + 0.052 * S, -0.045 * S],
        [L.torsoHalfW * 0.72, topRimY - 0.020 * S, -0.165 * S],
        [L.torsoHalfW * 0.58, bodyCenterY + L.packH * 0.05, -0.215 * S]
    ] : [
        [L.packW * 0.46, topRimY - 0.045 * S, bodyCenterZ + 0.012 * S],
        [L.packW * 0.57, topRimY - 0.010 * S, bodyCenterZ + 0.018 * S],
        [L.packW * 0.58, bodyCenterY + L.packH * 0.04, bodyCenterZ + 0.032 * S],
        [L.packW * 0.54, bodyCenterY - L.packH * 0.16, bodyCenterZ + 0.022 * S],
        [L.packW * 0.44, bodyCenterY - L.packH * 0.24, frontFaceZ + 0.018 * S]
    ];
    const drinkHose = markNamedPart(makeMesh('hydration_drink_hose', makeTaperedTube(hosePts, L.rHose, 20, 10), matTrim));
    packSwayPivot.add(drinkHose);

    const hoseTip = hosePts[hosePts.length - 1];
    const valveGroup = makeGroup('bite_valve_assembly');
    valveGroup.position.set(hoseTip[0], hoseTip[1], hoseTip[2]);
    const valveCollar = makeMesh('bite_valve_collar', makeRoundedBox(0.022 * S, 0.024 * S, 0.022 * S, 0.006 * S, 2, 2.3), matHardware);
    const valveNozzle = makeMesh('bite_valve_nozzle', makeRoundedBox(0.016 * S, 0.028 * S, 0.014 * S, 0.006 * S, 2, 2.5), matWater);
    valveNozzle.position.set(0, -0.020 * S, 0.006 * S);
    valveNozzle.rotation.x = 0.42;
    valveGroup.add(valveCollar, valveNozzle);
    packSwayPivot.add(valveGroup);

    // Right-Side Pressure Valve Dial (Circular Gauge Decal) & Night Beacon Pod
    const gaugeBody = markNamedPart(makeMesh('pressure_valve_dial', makeLatheProfile([
        [0, 0], [L.rGauge, 0], [L.rGauge, 0.014 * S], [L.rGauge * 0.92, 0.018 * S], [0, 0.018 * S]
    ], 18), matHardware));
    gaugeBody.rotation.z = -Math.PI * 0.5;
    gaugeBody.position.set(L.packW * 0.48, bodyCenterY + L.packH * 0.08, bodyCenterZ + 0.012 * S);
    packSwayPivot.add(gaugeBody);
    mountSurfaceDecal('decal_pressure_gauge', gaugeBody, matDecalGauge, [L.rGauge * 1.72, L.rGauge * 1.72], {
        face: '+x', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: packSwayPivot
    });

    const beaconHousing = markNamedPart(makeMesh('safety_beacon_housing', makeRoundedBox(0.036 * S, 0.054 * S, 0.024 * S, 0.008 * S, 2, 2.4), matTrim));
    beaconHousing.position.set(L.packW * 0.28, bodyCenterY + L.packH * 0.14, frontFaceZ + 0.006 * S);
    const beaconLens = makeMesh('safety_beacon_lens', makeRoundedBox(0.022 * S, 0.036 * S, 0.012 * S, 0.005 * S, 2, 2.5), matBeacon, false);
    beaconLens.position.set(L.packW * 0.28, bodyCenterY + L.packH * 0.14, frontFaceZ + 0.016 * S);
    packSwayPivot.add(beaconHousing, beaconLens);

    // 5. Asymmetric Left (-X) Side Mesh Pocket & Optional Insulated Canteen
    const sidePocket = makeMesh('side_mesh_pocket_l', makeRoundedBox(0.028 * S, L.packH * 0.34, L.packD * 0.64, 0.010 * S, 2, 2.4), matStrap);
    sidePocket.position.set(-L.packW * 0.50, bodyCenterY - L.packH * 0.22, bodyCenterZ);
    packSwayPivot.add(sidePocket);

    if (hasSideCanteen) {
        const canteenX = -L.packW * 0.54 - L.rCanteen * 0.65;
        const canteenBaseY = bodyCenterY - L.packH * 0.34;
        const canteenGeo = makeLatheProfile([
            [0, 0], [L.rCanteen * 0.88, 0], [L.rCanteen, 0.012 * S],
            [L.rCanteen, L.canteenH * 0.72], [L.rCanteen * 0.82, L.canteenH * 0.86],
            [L.rCanteen * 0.58, L.canteenH * 0.90], [L.rCanteen * 0.58, L.canteenH],
            [0, L.canteenH]
        ], 18);
        const canteenMesh = markNamedPart(makeMesh('side_insulated_canteen', canteenGeo, matHardware));
        canteenMesh.position.set(canteenX, canteenBaseY, bodyCenterZ);
        packSwayPivot.add(canteenMesh);

        const canteenGripBand = makeMesh('canteen_grip_band', makeLatheProfile([
            [0, 0], [L.rCanteen * 1.06, 0], [L.rCanteen * 1.06, L.canteenH * 0.28], [0, L.canteenH * 0.28]
        ], 16), matTrim);
        canteenGripBand.position.set(canteenX, canteenBaseY + L.canteenH * 0.26, bodyCenterZ);
        packSwayPivot.add(canteenGripBand);

        const canteenCap = makeMesh('canteen_screw_cap', makeRoundedBox(L.rCanteen * 1.24, 0.024 * S, L.rCanteen * 1.24, 0.007 * S, 2, 2.3), matTrim);
        canteenCap.position.set(canteenX, canteenBaseY + L.canteenH + 0.008 * S, bodyCenterZ);
        packSwayPivot.add(canteenCap);

        const carabiner = makeMesh('canteen_carabiner', makeTaperedTube([
            [-L.packW * 0.48, canteenBaseY + L.canteenH + 0.028 * S, bodyCenterZ],
            [canteenX + 0.004 * S, canteenBaseY + L.canteenH + 0.036 * S, bodyCenterZ + 0.008 * S],
            [canteenX, canteenBaseY + L.canteenH + 0.016 * S, bodyCenterZ],
            [-L.packW * 0.48, canteenBaseY + L.canteenH + 0.010 * S, bodyCenterZ - 0.006 * S]
        ], 0.0045 * S, 12, 6, { closed: true }), matHardware);
        packSwayPivot.add(carabiner);

        const cinchStrap = makeMesh('canteen_cinch_strap', makeRoundedBox(L.rCanteen * 2.35, 0.022 * S, L.rCanteen * 2.15, 0.006 * S, 2, 2.2), matStrap);
        cinchStrap.position.set(-L.packW * 0.50 - L.rCanteen * 0.42, canteenBaseY + L.canteenH * 0.40, bodyCenterZ);
        packSwayPivot.add(cinchStrap);
    }

    // 6. Articulated Top Storm Flap Lid (hinged at upper-rear rim, -X opens upward)
    const flapLidPivot = markNamedPart(mountPivotAtLocal('flap_lid_pivot', packSwayPivot, [0, topRimY + 0.012 * S, 0.008 * S], {
        role: 'flap_lid', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-110, 0] }, defaultOpenRatio: openAmount
    }));

    const flapOpenOffset = makeOffsetGroup(flapLidPivot, 'flap_lid_offset', { rot: [-openAmount * 1.65, 0, 0] });

    const flapTopPlate = markNamedPart(makeMesh('flap_lid_top', makeRoundedBox(L.packW * 1.02, L.flapThick, L.flapD * 1.04, 0.012 * S, 2, 2.45), matFabric));
    flapTopPlate.position.set(0, L.flapThick * 0.35, L.flapD * 0.50);
    flapOpenOffset.add(flapTopPlate);

    const flapFrontLip = makeMesh('flap_lid_front_lip', makeRoundedBox(L.packW * 0.96, 0.068 * S, 0.026 * S, 0.010 * S, 2, 2.4), matFabric);
    flapFrontLip.position.set(0, -0.022 * S, L.flapD * 0.98);
    flapOpenOffset.add(flapFrontLip);

    const flapTrimBand = makeMesh('flap_lid_trim_band', makeRoundedBox(L.packW * 1.04, 0.016 * S, L.flapD * 0.30, 0.006 * S, 2, 2.3), matTrim);
    flapTrimBand.position.set(0, L.flapThick * 0.62, L.flapD * 0.24);
    flapOpenOffset.add(flapTrimBand);

    const topGrabHandle = markNamedPart(makeMesh('top_grab_handle', makeTaperedTube([
        [-0.056 * S, L.flapThick * 0.65, L.flapD * 0.24],
        [-0.042 * S, L.flapThick * 0.65 + 0.036 * S, L.flapD * 0.24],
        [0.042 * S, L.flapThick * 0.65 + 0.036 * S, L.flapD * 0.24],
        [0.056 * S, L.flapThick * 0.65, L.flapD * 0.24]
    ], 0.0085 * S, 14, 8, { profile: 'strap', aspect: 0.55 }), matTrim));
    flapOpenOffset.add(topGrabHandle);

    const claspStrap = makeMesh('flap_clasp_strap', makeRoundedBox(0.034 * S, 0.072 * S, 0.012 * S, 0.004 * S, 2, 2.2), matStrap);
    claspStrap.position.set(0, -0.056 * S, L.flapD * 1.03);
    const claspBuckle = markNamedPart(makeMesh('flap_clasp_buckle', makeRoundedBox(0.046 * S, 0.038 * S, 0.018 * S, 0.006 * S, 2, 2.3), matHardware));
    claspBuckle.position.set(0, -0.082 * S, L.flapD * 1.05);
    flapOpenOffset.add(claspStrap, claspBuckle);

    mountSurfaceDecal('decal_pack_crest', flapTopPlate, matDecalCrest, [0.092 * S, 0.092 * S], {
        face: '+y', shape: 'rect', surfaceOffset: 0.0045, offsetUV: [0, -0.018 * S], conformToSurface: 'auto', parent: flapOpenOffset
    });

    // 7. Sockets & Analytical Colliders
    addSocket('attach_root', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'backpack' });
    addSocket('top_stack', flapOpenOffset, [0, L.flapThick * 0.90, L.flapD * 0.56], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('side_clip_l', packSwayPivot, [-L.packW * 0.54, bodyCenterY - L.packH * 0.04, bodyCenterZ], [0, -Math.PI * 0.5, 0], { accepts: ['prop_small', 'tool'] });

    addCollider({
        name: 'col_back_pad', type: 'box', parentNode: animGroup,
        center: [0, 0, L.backPadD * 0.5], halfExtents: [L.backPadW * 0.5, L.backPadH * 0.5, L.backPadD * 0.55], layer: 'equipment'
    });
    addCollider({
        name: 'col_pack_body', type: 'box', parentNode: packSwayPivot,
        center: [0, bodyCenterY, bodyCenterZ], halfExtents: [L.packW * 0.54, L.packH * 0.48, L.packD * 0.55], layer: 'equipment'
    });
    addCollider({
        name: 'col_flap_lid', type: 'box', parentNode: flapOpenOffset,
        center: [0, 0, L.flapD * 0.52], halfExtents: [L.packW * 0.52, L.flapThick * 1.1, L.flapD * 0.54], layer: 'equipment'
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