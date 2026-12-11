// Asset: bolt_action_rifle | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Archetype: handheld_weapon (ranged_firearm) | Rig: handheld_showcase | Pivot: grip-center [0,0,0]
// Strict Z-order: stock < grip(0) < receiver/forend < barrel/muzzle(+Z); prismatic -Z bolt slide

export const meta = {
    id: 'bolt_action_rifle',
    name: 'Bolt-Action Marksman Rifle',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.65, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_ranged', 'two_handed_required', 'bolt_action', 'optic_mount'],
    sceneTags: ['weapon', 'rifle', 'bolt_action', 'marksman', 'sniper', 'ranged', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        finish: { type: 'select', group: 'style', default: 'walnut_steel', options: ['walnut_steel', 'tactical_matte', 'brass_royal'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        barrelLength: { type: 'number', group: 'proportion', default: 0.46, min: 0.34, max: 0.58, step: 0.06 },
        hasScope: { type: 'boolean', group: 'structure', default: true },
        hasBipod: { type: 'boolean', group: 'structure', default: false },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Walnut Marksman', values: { finish: 'walnut_steel', accentColor: '', barrelLength: 0.46, hasScope: true, hasBipod: false, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Scout Carbine', values: { finish: 'walnut_steel', accentColor: '', barrelLength: 0.34, hasScope: false, hasBipod: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Long-Range Sniper', values: { finish: 'tactical_matte', accentColor: '', barrelLength: 0.58, hasScope: true, hasBipod: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Night-Ops Marksman', values: { finish: 'tactical_matte', accentColor: '#00E5FF', barrelLength: 0.48, hasScope: true, hasBipod: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Royal Infantry Rifle', values: { finish: 'brass_royal', accentColor: '#FF9E2C', barrelLength: 0.40, hasScope: false, hasBipod: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['tactical_ammo_pouch', 'military_rifle_case', 'ranger_field_binoculars', 'brass_cartridge_clip'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, mountPivotAtLocal,
        inferEquipmentRoleProfile,
        makeBeveledExtrude, makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
        makeStrutBetween, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket,
        addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const finish = pick(options.finish, ['walnut_steel', 'tactical_matte', 'brass_royal'], 'walnut_steel');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const barrelLength = clamp(options.barrelLength, 0.34, 0.58, 0.46);
    const hasScope = options.hasScope !== undefined ? Boolean(options.hasScope) : true;
    const hasBipod = options.hasBipod !== undefined ? Boolean(options.hasBipod) : false;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ finish, accentColor, barrelLength, hasScope, hasBipod, nightMode, scale: S });

    inferEquipmentRoleProfile({
        id: meta.id, name: meta.name, sceneTags: meta.sceneTags,
        rarity: finish === 'brass_royal' ? 'legendary' : finish === 'tactical_matte' ? 'epic' : 'rare'
    });

    const PALETTES = {
        walnut_steel: {
            stock: '#8D5B34', stockTrim: '#6A4123', steel: '#3D4550', bolt: '#C4CED8',
            hardware: '#D4A24C', rubber: '#2A2E34', glass: '#6FD0F2', glow: '#39FF88', label: 'M-98'
        },
        tactical_matte: {
            stock: '#3A414A', stockTrim: '#2B3038', steel: '#2D333B', bolt: '#A8B3BE',
            hardware: '#6B7480', rubber: '#22262C', glass: '#58C4F6', glow: '#00E5FF', label: 'MK-IV'
        },
        brass_royal: {
            stock: '#6E3F24', stockTrim: '#4E2A16', steel: '#343A44', bolt: '#D8E0E8',
            hardware: '#DFA94B', rubber: '#2E2622', glass: '#7CE0FF', glow: '#FF9E2C', label: 'REX-7'
        }
    };
    const pal = PALETTES[finish] || PALETTES.walnut_steel;
    const glowHex = resolveHex(accentColor, pal.glow);

    const barrelStartZ = 0.225 * S;
    const barrelLen = barrelLength * S;
    const barrelEndZ = barrelStartZ + barrelLen;
    const muzzleLen = 0.058 * S;
    const muzzleZ = barrelEndZ + muzzleLen * 0.82;
    const receiverZ = 0.140 * S;
    const receiverLen = 0.185 * S;
    const barrelY = 0.098 * S;
    const receiverH = 0.056 * S;
    const receiverW = 0.054 * S;
    const receiverTopY = barrelY + receiverH * 0.44;
    const forendEndZ = Math.min(barrelStartZ + barrelLen * 0.42, 0.40 * S);

    const L = strictLayout({
        S,
        stockW: 0.050 * S,
        forendW: 0.054 * S,
        forendY: 0.056 * S,
        forendEndZ,
        offhandZ: 0.285 * S,
        receiverZ,
        receiverLen,
        receiverW,
        receiverH,
        receiverTopY,
        barrelY,
        barrelStartZ,
        barrelLen,
        barrelEndZ,
        rBarrelBase: 0.019 * S,
        rBarrelTip: 0.0135 * S,
        muzzleLen,
        muzzleZ,
        boltRestZ: receiverZ - 0.012 * S,
        boltStroke: 0.072 * S,
        rBolt: 0.013 * S,
        scopeY: receiverTopY + 0.054 * S,
        rScopeTube: 0.0165 * S,
        rScopeObj: 0.028 * S,
        rScopeOc: 0.023 * S
    });

    const matStock = makeMat('mat_rifle_stock', 'wood_natural', {
        color: pal.stock, roughness: 0.72, metalness: 0.03,
        microKind: finish === 'tactical_matte' ? 'carbon_weave' : 'wood'
    });
    const matStockTrim = makeMat('mat_rifle_stock_trim', 'wood_natural', {
        color: pal.stockTrim, roughness: 0.76, metalness: 0.03, microKind: 'leather'
    });
    const matSteel = makeMat('mat_rifle_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.90
    });
    const matBolt = makeMat('mat_rifle_bolt', 'metal_hardware', {
        color: pal.bolt, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.94
    });
    const matHardware = makeMat('mat_rifle_hardware', 'metal_hardware', {
        color: pal.hardware, roughness: 0.26, metalness: 0.54, hdrMetalness: 0.88
    });
    const matRubber = makeMat('mat_rifle_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
    });
    const matGlass = makeMat('mat_rifle_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.09, metalness: 0.14,
        transparent: true, opacity: 0.58, depthWrite: false
    });
    const matGlow = makeMat('mat_rifle_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.finish] || PALETTES.walnut_steel;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_rifle_stock) matByName.mat_rifle_stock.color.set(p.stock);
        if (matByName.mat_rifle_stock_trim) matByName.mat_rifle_stock_trim.color.set(p.stockTrim);
        if (matByName.mat_rifle_steel) matByName.mat_rifle_steel.color.set(p.steel);
        if (matByName.mat_rifle_bolt) matByName.mat_rifle_bolt.color.set(p.bolt);
        if (matByName.mat_rifle_hardware) matByName.mat_rifle_hardware.color.set(p.hardware);
        if (matByName.mat_rifle_rubber) matByName.mat_rifle_rubber.color.set(p.rubber);
        if (matByName.mat_rifle_glass) matByName.mat_rifle_glass.color.set(p.glass);
        if (matByName.mat_rifle_glow) {
            matByName.mat_rifle_glow.color.set(g);
            setDayEmissive(matByName.mat_rifle_glow, g, 0.30);
            setNightEmissive(matByName.mat_rifle_glow, g, 1.45);
        }
    });

    const buttGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.300 * S, -0.068 * S],
        [-0.295 * S, 0.062 * S],
        [-0.145 * S, 0.072 * S],
        [-0.075 * S, 0.056 * S],
        [-0.010 * S, 0.076 * S],
        [0.065 * S, 0.080 * S],
        [0.065 * S, 0.024 * S],
        [0.018 * S, 0.016 * S],
        [0.008 * S, -0.044 * S],
        [-0.036 * S, -0.046 * S],
        [-0.052 * S, 0.008 * S],
        [-0.135 * S, -0.024 * S]
    ], L.stockW, 0.009 * S, { axis: 'x', cornerRadius: 0.012 * S, bevelSegments: 2 }), 0.12);
    const buttMesh = markNamedPart(makeMesh('rifle_buttstock', buttGeo, matStock));
    animGroup.add(buttMesh);
    buttGeo.dispose();

    const buttCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.stockW * 1.08, 0.132 * S, 0.016 * S, 0.005 * S, 2, 2.4));
    const buttCollar = makeMesh('rifle_buttplate_collar', buttCollarGeo, matHardware);
    buttCollar.position.set(0, -0.003 * S, -0.302 * S);
    animGroup.add(buttCollar);
    buttCollarGeo.dispose();

    const buttPadGeo = makeRoundedBox(L.stockW * 1.04, 0.128 * S, 0.026 * S, 0.007 * S, 2, 2.3);
    const buttPad = markNamedPart(makeMesh('rifle_buttpad', buttPadGeo, matRubber));
    buttPad.position.set(0, -0.003 * S, -0.318 * S);
    animGroup.add(buttPad);
    buttPadGeo.dispose();

    const cheekGeo = makeRoundedBox(L.stockW * 1.18, 0.036 * S, 0.118 * S, 0.010 * S, 2, 2.5);
    const cheekMesh = makeMesh('rifle_cheek_pad', cheekGeo, matStockTrim);
    cheekMesh.position.set(0, 0.058 * S, -0.205 * S);
    animGroup.add(cheekMesh);
    cheekGeo.dispose();

    const gripCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.stockW * 1.06, 0.016 * S, 0.050 * S, 0.005 * S, 2, 2.4));
    const gripCap = makeMesh('rifle_grip_cap', gripCapGeo, matHardware);
    gripCap.position.set(0, -0.044 * S, -0.014 * S);
    animGroup.add(gripCap);
    gripCapGeo.dispose();

    const gripPanelGeo = makeRoundedBox(0.008 * S, 0.052 * S, 0.032 * S, 0.003 * S, 2, 2.4);
    for (const sx of [-1, 1]) {
        const gp = makeMesh(`rifle_grip_panel_${sx > 0 ? 'l' : 'r'}`, gripPanelGeo, matRubber);
        gp.position.set(sx * (L.stockW * 0.50), -0.004 * S, -0.010 * S);
        gp.rotation.x = 0.24;
        animGroup.add(gp);
    }
    gripPanelGeo.dispose();

    const swivelGeo = new THREE.TorusGeometry(0.013 * S, 0.0038 * S, 6, 12);
    const rearSwivel = makeMesh('rifle_rear_swivel', swivelGeo, matHardware);
    rearSwivel.position.set(0, -0.058 * S, -0.245 * S);
    rearSwivel.rotation.y = Math.PI * 0.5;
    animGroup.add(rearSwivel);

    const forendGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [0.052 * S, 0.024 * S],
        [0.052 * S, 0.088 * S],
        [L.forendEndZ, 0.084 * S],
        [L.forendEndZ + 0.018 * S, 0.064 * S],
        [L.forendEndZ - 0.014 * S, 0.036 * S],
        [0.195 * S, 0.026 * S]
    ], L.forendW, 0.008 * S, { axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 2 }), 0.12);
    const forendMesh = markNamedPart(makeMesh('rifle_forend', forendGeo, matStock));
    animGroup.add(forendMesh);
    forendGeo.dispose();

    const ventGeoL = makeRecessedPanel(0.012 * S, 0.026 * S, 0.125 * S, 0.005 * S, 0.006 * S, 0.002 * S, { upAxis: '+x' });
    const ventL = makeMesh('rifle_forend_vent_l', ventGeoL, matStockTrim);
    ventL.position.set(L.forendW * 0.50 + 0.003 * S, L.forendY + 0.004 * S, L.offhandZ);
    animGroup.add(ventL);
    ventGeoL.dispose();

    const ventGeoR = makeRecessedPanel(0.012 * S, 0.026 * S, 0.125 * S, 0.005 * S, 0.006 * S, 0.002 * S, { upAxis: '-x' });
    const ventR = makeMesh('rifle_forend_vent_r', ventGeoR, matStockTrim);
    ventR.position.set(-(L.forendW * 0.50 + 0.003 * S), L.forendY + 0.004 * S, L.offhandZ);
    animGroup.add(ventR);
    ventGeoR.dispose();

    const handguardLen = Math.max(0.11 * S, L.forendEndZ - L.barrelStartZ - 0.015 * S);
    const handguardGeo = makeRoundedBox(L.forendW * 0.88, 0.028 * S, handguardLen, 0.009 * S, 2, 2.5);
    const handguardMesh = makeMesh('rifle_upper_handguard', handguardGeo, matStockTrim);
    handguardMesh.position.set(0, L.barrelY + 0.012 * S, L.barrelStartZ + handguardLen * 0.5 + 0.006 * S);
    animGroup.add(handguardMesh);
    handguardGeo.dispose();

    const bandGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.forendW * 1.12, 0.068 * S, 0.022 * S, 0.006 * S, 2, 2.4));
    const rivetGeo = new THREE.SphereGeometry(0.0058 * S, 8, 6);
    const bandPositionsZ = [L.barrelStartZ + 0.032 * S, L.forendEndZ - 0.022 * S];
    for (const [idx, bz] of bandPositionsZ.entries()) {
        const band = makeMesh(`rifle_barrel_band_${idx === 0 ? 'rear' : 'front'}`, bandGeo, matHardware);
        band.position.set(0, L.forendY + 0.024 * S, bz);
        animGroup.add(band);
        for (const sx of [-1, 1]) {
            const riv = makeMesh(`rifle_band_rivet_${idx}_${sx > 0 ? 'l' : 'r'}`, rivetGeo, matBolt);
            riv.position.set(sx * (L.forendW * 0.57), L.forendY + 0.024 * S, bz);
            animGroup.add(riv);
        }
    }
    bandGeo.dispose();
    rivetGeo.dispose();

    const frontSwivel = makeMesh('rifle_front_swivel', swivelGeo, matHardware);
    frontSwivel.position.set(0, L.forendY - 0.024 * S, L.forendEndZ - 0.025 * S);
    frontSwivel.rotation.y = Math.PI * 0.5;
    animGroup.add(frontSwivel);
    swivelGeo.dispose();

    const tgGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [0.012 * S, 0.030 * S],
        [0.102 * S, 0.030 * S],
        [0.096 * S, -0.014 * S],
        [0.028 * S, -0.018 * S],
        [0.012 * S, 0.002 * S]
    ], 0.022 * S, 0.004 * S, {
        axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 2,
        holes: [[
            [0.026 * S, 0.020 * S],
            [0.086 * S, 0.020 * S],
            [0.082 * S, -0.005 * S],
            [0.034 * S, -0.007 * S]
        ]]
    }), 0.14);
    const tgMesh = markNamedPart(makeMesh('rifle_trigger_guard', tgGeo, matSteel));
    animGroup.add(tgMesh);
    tgGeo.dispose();

    const trigGeo = makeBeveledExtrude([
        [0.056 * S, 0.024 * S],
        [0.066 * S, 0.024 * S],
        [0.056 * S, 0.001 * S],
        [0.048 * S, 0.003 * S]
    ], 0.008 * S, 0.002 * S, { axis: 'x', cornerRadius: 0.002 * S, bevelSegments: 2 });
    const trigMesh = makeMesh('rifle_trigger_shoe', trigGeo, matBolt);
    animGroup.add(trigMesh);
    trigGeo.dispose();

    const magGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.038 * S, 0.028 * S, 0.096 * S, 0.006 * S, 2, 2.5));
    const magMesh = markNamedPart(makeMesh('rifle_mag_floorplate', magGeo, matSteel));
    magMesh.position.set(0, 0.020 * S, 0.146 * S);
    animGroup.add(magMesh);
    magGeo.dispose();

    const latchGeo = makeRoundedBox(0.022 * S, 0.012 * S, 0.016 * S, 0.003 * S, 2, 2.4);
    const latchMesh = makeMesh('rifle_mag_latch', latchGeo, matHardware);
    latchMesh.position.set(0, 0.006 * S, 0.104 * S);
    animGroup.add(latchMesh);
    latchGeo.dispose();

    const recGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.receiverW, L.receiverH, L.receiverLen, 0.010 * S, 2, 2.55), 0.14);
    const recMesh = markNamedPart(makeMesh('rifle_receiver_body', recGeo, matSteel));
    recMesh.position.set(0, L.barrelY, L.receiverZ);
    animGroup.add(recMesh);
    recGeo.dispose();

    const portGeo = makeRecessedPanel(L.receiverW * 0.68, 0.014 * S, 0.088 * S, 0.006 * S, 0.009 * S, 0.002 * S, { upAxis: '+y' });
    const portMesh = makeMesh('rifle_ejection_port', portGeo, matRubber);
    portMesh.position.set(-0.004 * S, L.receiverTopY + 0.003 * S, L.receiverZ + 0.004 * S);
    animGroup.add(portMesh);
    portGeo.dispose();

    const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, 0.014 * S, L.receiverLen * 0.92, 0.003 * S, 2, 2.6));
    const railMesh = markNamedPart(makeMesh('rifle_optic_rail', railGeo, matSteel));
    railMesh.position.set(0, L.receiverTopY + 0.011 * S, L.receiverZ);
    animGroup.add(railMesh);
    railGeo.dispose();

    const lugGeo = makeRoundedBox(0.032 * S, 0.006 * S, 0.014 * S, 0.0015 * S, 1, 2.4);
    for (let i = 0; i < 5; i++) {
        const lug = makeMesh(`rifle_rail_lug_${i}`, lugGeo, matHardware);
        lug.position.set(0, L.receiverTopY + 0.019 * S, L.receiverZ - 0.064 * S + i * 0.032 * S);
        animGroup.add(lug);
    }
    lugGeo.dispose();

    const proofMat = makeCanvasDecal('mat_rifle_proof_plate', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.steel;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.hardware;
        ctx2d.lineWidth = 8;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = pal.bolt;
        ctx2d.font = 'bold 54px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText(pal.label, w * 0.5, h * 0.42, w - 40);
        ctx2d.fillStyle = pal.hardware;
        ctx2d.font = 'bold 26px monospace';
        ctx2d.fillText('CAL .308', w * 0.5, h * 0.74, w - 40);
    }, { width: 512, height: 192, roughness: 0.28, metalness: 0.35 });
    mountSurfaceDecal('rifle_receiver_plate', recMesh, proofMat, [0.115 * S, 0.036 * S], {
        face: '+x', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const crestMat = makeCanvasDecal('mat_rifle_stock_crest', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.stockTrim;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.46, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.strokeStyle = pal.hardware;
        ctx2d.lineWidth = 12;
        ctx2d.stroke();
        ctx2d.fillStyle = pal.hardware;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.18);
        ctx2d.lineTo(w * 0.78, h * 0.5);
        ctx2d.lineTo(w * 0.5, h * 0.82);
        ctx2d.lineTo(w * 0.22, h * 0.5);
        ctx2d.closePath();
        ctx2d.fill();
    }, { width: 256, height: 256, roughness: 0.34, metalness: 0.32, clipCircle: true });
    mountSurfaceDecal('rifle_stock_crest', buttMesh, crestMat, [0.044 * S, 0.044 * S], {
        face: '+x', shape: 'circle', offsetUV: [-0.045 * S, 0.008 * S], surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const boltSlidePivot = markNamedPart(mountPivotAtLocal('recoil_slide_pivot', animGroup, [0, L.barrelY, L.boltRestZ], {
        role: 'recoil_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [-L.boltStroke, 0] }, defaultOpenRatio: 0
    }));

    const boltBodyGeo = makeLatheProfile([
        [0, -0.056 * S], [L.rBolt, -0.056 * S], [L.rBolt, 0.054 * S],
        [L.rBolt * 0.78, 0.062 * S], [0, 0.062 * S]
    ], 14);
    const boltBodyMesh = markNamedPart(makeMesh('rifle_bolt_body', boltBodyGeo, matBolt));
    boltBodyMesh.rotation.x = Math.PI * 0.5;
    boltSlidePivot.add(boltBodyMesh);
    boltBodyGeo.dispose();

    const shroudGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.030 * S, 0.032 * S, 0.034 * S, 0.007 * S, 2, 2.5));
    const shroudMesh = makeMesh('rifle_bolt_shroud', shroudGeo, matSteel);
    shroudMesh.position.set(0, 0.002 * S, -0.072 * S);
    boltSlidePivot.add(shroudMesh);
    shroudGeo.dispose();

    const safetyGeo = makeRoundedBox(0.010 * S, 0.018 * S, 0.022 * S, 0.003 * S, 2, 2.4);
    const safetyMesh = makeMesh('rifle_bolt_safety', safetyGeo, matHardware);
    safetyMesh.position.set(-0.014 * S, 0.014 * S, -0.070 * S);
    safetyMesh.rotation.z = 0.42;
    boltSlidePivot.add(safetyMesh);
    safetyGeo.dispose();

    const indGeo = new THREE.SphereGeometry(0.0055 * S, 8, 6);
    const indMesh = makeMesh('rifle_bolt_indicator', indGeo, matGlow, false);
    indMesh.position.set(0, 0.004 * S, -0.089 * S);
    boltSlidePivot.add(indMesh);
    indGeo.dispose();

    const stemGeo = makeTaperedTube([
        [-0.010 * S, 0.002 * S, -0.044 * S],
        [-0.038 * S, -0.006 * S, -0.054 * S],
        [-0.052 * S, -0.028 * S, -0.060 * S]
    ], [0.0075 * S, 0.0068 * S, 0.0062 * S], 10, 8);
    const stemMesh = makeMesh('rifle_bolt_stem', stemGeo, matBolt);
    boltSlidePivot.add(stemMesh);
    stemGeo.dispose();

    const knobGeo = new THREE.SphereGeometry(0.0145 * S, 12, 10);
    const knobMesh = markNamedPart(makeMesh('rifle_bolt_knob', knobGeo, matHardware));
    knobMesh.position.set(-0.054 * S, -0.032 * S, -0.062 * S);
    boltSlidePivot.add(knobMesh);
    knobGeo.dispose();

    const barrelGeo = makeLatheProfile([
        [0, 0],
        [L.rBarrelBase * 1.18, 0],
        [L.rBarrelBase * 1.18, 0.026 * S],
        [L.rBarrelBase, 0.036 * S],
        [L.rBarrelBase * 0.88, L.barrelLen * 0.45],
        [L.rBarrelTip * 1.06, L.barrelLen * 0.88],
        [L.rBarrelTip, L.barrelLen],
        [0, L.barrelLen]
    ], 16);
    const barrelMesh = markNamedPart(makeMesh('rifle_barrel', barrelGeo, matSteel));
    barrelMesh.rotation.x = Math.PI * 0.5;
    barrelMesh.position.set(0, L.barrelY, L.barrelStartZ);
    animGroup.add(barrelMesh);
    barrelGeo.dispose();

    const rearSightBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, 0.018 * S, 0.036 * S, 0.004 * S, 2, 2.5));
    const rearSightBase = makeMesh('rifle_rear_sight_base', rearSightBaseGeo, matSteel);
    rearSightBase.position.set(0, L.barrelY + L.rBarrelBase + 0.006 * S, L.barrelStartZ + 0.048 * S);
    animGroup.add(rearSightBase);
    rearSightBaseGeo.dispose();

    const rearNotchGeo = makeRoundedBox(0.024 * S, 0.012 * S, 0.010 * S, 0.002 * S, 1, 2.4);
    const rearNotch = makeMesh('rifle_rear_sight_notch', rearNotchGeo, matHardware);
    rearNotch.position.set(0, L.barrelY + L.rBarrelBase + 0.016 * S, L.barrelStartZ + 0.040 * S);
    animGroup.add(rearNotch);
    rearNotchGeo.dispose();

    const frontSightZ = L.barrelEndZ - 0.032 * S;
    const frontBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.020 * S, 0.028 * S, 0.004 * S, 2, 2.5));
    const frontBase = makeMesh('rifle_front_sight_base', frontBaseGeo, matSteel);
    frontBase.position.set(0, L.barrelY + L.rBarrelTip + 0.006 * S, frontSightZ);
    animGroup.add(frontBase);
    frontBaseGeo.dispose();

    const frontPostGeo = makeRoundedBox(0.007 * S, 0.020 * S, 0.012 * S, 0.002 * S, 1, 2.4);
    const frontPost = makeMesh('rifle_front_sight_post', frontPostGeo, matSteel);
    frontPost.position.set(0, L.barrelY + L.rBarrelTip + 0.020 * S, frontSightZ);
    animGroup.add(frontPost);
    frontPostGeo.dispose();

    const frontDotGeo = new THREE.SphereGeometry(0.0042 * S, 8, 6);
    const frontDot = makeMesh('rifle_front_sight_dot', frontDotGeo, matGlow, false);
    frontDot.position.set(0, L.barrelY + L.rBarrelTip + 0.025 * S, frontSightZ - 0.006 * S);
    animGroup.add(frontDot);
    frontDotGeo.dispose();

    const brakeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.034 * S, 0.034 * S, L.muzzleLen, 0.006 * S, 2, 2.6), 0.14);
    const brakeMesh = markNamedPart(makeMesh('rifle_muzzle_brake', brakeGeo, matSteel));
    brakeMesh.position.set(0, L.barrelY, L.barrelEndZ + L.muzzleLen * 0.34);
    animGroup.add(brakeMesh);
    brakeGeo.dispose();

    const baffleGeoL = makeRecessedPanel(0.009 * S, 0.018 * S, L.muzzleLen * 0.68, 0.004 * S, 0.005 * S, 0.0015 * S, { upAxis: '+x' });
    const baffleL = makeMesh('rifle_muzzle_baffle_l', baffleGeoL, matRubber);
    baffleL.position.set(0.018 * S, L.barrelY, L.barrelEndZ + L.muzzleLen * 0.36);
    animGroup.add(baffleL);
    baffleGeoL.dispose();

    const baffleGeoR = makeRecessedPanel(0.009 * S, 0.018 * S, L.muzzleLen * 0.68, 0.004 * S, 0.005 * S, 0.0015 * S, { upAxis: '-x' });
    const baffleR = makeMesh('rifle_muzzle_baffle_r', baffleGeoR, matRubber);
    baffleR.position.set(-0.018 * S, L.barrelY, L.barrelEndZ + L.muzzleLen * 0.36);
    animGroup.add(baffleR);
    baffleGeoR.dispose();

    const boreGeo = makeLatheProfile([
        [0, 0], [0.010 * S, 0], [0.010 * S, 0.006 * S], [0, 0.006 * S]
    ], 12);
    const boreMesh = makeMesh('rifle_muzzle_bore', boreGeo, matRubber);
    boreMesh.rotation.x = Math.PI * 0.5;
    boreMesh.position.set(0, L.barrelY, L.muzzleZ - 0.004 * S);
    animGroup.add(boreMesh);
    boreGeo.dispose();

    if (hasScope) {
        const ringGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.048 * S, 0.022 * S, 0.005 * S, 2, 2.5));
        const screwGeo = new THREE.SphereGeometry(0.0065 * S, 8, 6);
        for (const [idx, rz] of [L.receiverZ - 0.048 * S, L.receiverZ + 0.048 * S].entries()) {
            const ring = makeMesh(`rifle_scope_ring_${idx}`, ringGeo, matHardware);
            ring.position.set(0, L.receiverTopY + 0.036 * S, rz);
            animGroup.add(ring);
            const screw = makeMesh(`rifle_scope_screw_${idx}`, screwGeo, matBolt);
            screw.position.set(0.020 * S, L.receiverTopY + 0.024 * S, rz);
            animGroup.add(screw);
        }
        ringGeo.dispose();
        screwGeo.dispose();

        const scopeTubeGeo = makeLatheProfile([
            [0, -0.118 * S],
            [L.rScopeOc, -0.118 * S],
            [L.rScopeOc, -0.072 * S],
            [L.rScopeTube, -0.056 * S],
            [L.rScopeTube, 0.052 * S],
            [L.rScopeObj, 0.088 * S],
            [L.rScopeObj, 0.146 * S],
            [L.rScopeObj * 0.88, 0.146 * S],
            [0, 0.140 * S]
        ], 18);
        const scopeTube = markNamedPart(makeMesh('rifle_scope_tube', scopeTubeGeo, matSteel));
        scopeTube.rotation.x = Math.PI * 0.5;
        scopeTube.position.set(0, L.scopeY, L.receiverZ);
        animGroup.add(scopeTube);
        scopeTubeGeo.dispose();

        const turretGeo = makeLatheProfile([
            [0, 0], [0.011 * S, 0], [0.011 * S, 0.018 * S], [0.009 * S, 0.021 * S], [0, 0.021 * S]
        ], 12);
        const topTurret = makeMesh('rifle_scope_turret_top', turretGeo, matHardware);
        topTurret.position.set(0, L.scopeY + L.rScopeTube - 0.003 * S, L.receiverZ);
        animGroup.add(topTurret);

        const sideTurret = makeMesh('rifle_scope_turret_side', turretGeo, matHardware);
        sideTurret.rotation.z = Math.PI * 0.5;
        sideTurret.position.set(-(L.rScopeTube - 0.003 * S), L.scopeY, L.receiverZ);
        animGroup.add(sideTurret);
        turretGeo.dispose();

        const objLensGeo = makeLatheProfile([
            [0, 0], [L.rScopeObj * 0.84, 0], [L.rScopeObj * 0.84, 0.006 * S], [0, 0.006 * S]
        ], 16);
        const objLens = makeMesh('rifle_scope_lens_front', objLensGeo, matGlass, false);
        objLens.rotation.x = Math.PI * 0.5;
        objLens.position.set(0, L.scopeY, L.receiverZ + 0.142 * S);
        animGroup.add(objLens);
        objLensGeo.dispose();

        const ocLensGeo = makeLatheProfile([
            [0, 0], [L.rScopeOc * 0.82, 0], [L.rScopeOc * 0.82, 0.006 * S], [0, 0.006 * S]
        ], 16);
        const ocLens = makeMesh('rifle_scope_lens_rear', ocLensGeo, matGlass, false);
        ocLens.rotation.x = Math.PI * 0.5;
        ocLens.position.set(0, L.scopeY, L.receiverZ - 0.120 * S);
        animGroup.add(ocLens);
        ocLensGeo.dispose();

        const reticleGeo = new THREE.TorusGeometry(L.rScopeOc * 0.62, 0.0024 * S, 6, 16);
        const reticleRing = makeMesh('rifle_scope_reticle_ring', reticleGeo, matGlow, false);
        reticleRing.position.set(0, L.scopeY, L.receiverZ - 0.119 * S);
        animGroup.add(reticleRing);
        reticleGeo.dispose();
    }

    if (hasBipod) {
        const bipodZ = L.forendEndZ - 0.032 * S;
        const yokeY = L.forendY - 0.024 * S;
        const yokeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.024 * S, 0.036 * S, 0.005 * S, 2, 2.5));
        const yoke = markNamedPart(makeMesh('rifle_bipod_yoke', yokeGeo, matSteel));
        yoke.position.set(0, yokeY, bipodZ);
        animGroup.add(yoke);
        yokeGeo.dispose();

        const footGeo = makeRoundedBox(0.024 * S, 0.018 * S, 0.030 * S, 0.005 * S, 2, 2.4);
        const collarGeo = makeRoundedBox(0.018 * S, 0.022 * S, 0.018 * S, 0.004 * S, 2, 2.4);
        for (const sx of [-1, 1]) {
            const tag = sx > 0 ? 'l' : 'r';
            const topPt = [sx * 0.016 * S, yokeY - 0.004 * S, bipodZ];
            const botPt = [sx * 0.088 * S, yokeY - 0.165 * S, bipodZ + 0.036 * S];
            makeStrutBetween(`rifle_bipod_leg_${tag}`, topPt, botPt, [0.0085 * S, 0.0068 * S], matSteel, {
                embed: 0.008 * S, radialSeg: 10, parent: animGroup
            });
            const collar = makeMesh(`rifle_bipod_collar_${tag}`, collarGeo, matHardware);
            collar.position.set(
                (topPt[0] + botPt[0]) * 0.5,
                (topPt[1] + botPt[1]) * 0.5,
                (topPt[2] + botPt[2]) * 0.5
            );
            animGroup.add(collar);
            const foot = makeMesh(`rifle_bipod_foot_${tag}`, footGeo, matRubber);
            foot.position.set(botPt[0], botPt[1] - 0.004 * S, botPt[2]);
            animGroup.add(foot);
        }
        footGeo.dispose();
        collarGeo.dispose();
    }

    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_ranged' });
    addSocket('grip_offhand', animGroup, [0, L.forendY - 0.018 * S, L.offhandZ], [0, 0, 0], { provides: 'weapon_ranged' });
    addSocket('muzzle_fx', animGroup, [0, L.barrelY, L.muzzleZ + 0.008 * S], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addSocket('optic_rail', animGroup, [0, L.receiverTopY + 0.020 * S, L.receiverZ], [0, 0, 0], { accepts: ['prop_small'] });

    addAutoCollider([buttMesh, forendMesh, recMesh, barrelMesh, brakeMesh], {
        name: 'col_rifle_main', type: 'box', parentNode: animGroup, layer: 'equipment'
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}