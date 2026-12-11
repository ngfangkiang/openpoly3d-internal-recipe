// Asset: medical_ice_pack | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Reusable frost-gel cold compress with translucent vinyl pouch, ribbed cap, and compression wrap.
// Archetype: loot_pickup | Rig: handheld_showcase | Pivot: bottom-center

export const meta = {
    id: 'medical_ice_pack',
    name: 'Frost Gel Ice Pack',
    pack: 'loot_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.24, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'consumable_heal', 'cold_compress'],
    sceneTags: ['medical', 'ice_pack', 'first_aid', 'healing', 'consumable', 'loot', 'pickup', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'arctic_blue', options: ['arctic_blue', 'mint_clinic', 'berry_gel'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        packThickness: { type: 'number', group: 'proportion', default: 1.0, min: 0.75, max: 1.30, step: 0.05 },
        hasWrapStrap: { type: 'boolean', group: 'structure', default: true },
        hasFrostCrystals: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.80, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Arctic Gel Pack', values: { colorway: 'arctic_blue', accentColor: '', packThickness: 1.0, hasWrapStrap: true, hasFrostCrystals: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Slim Clinic Pack', values: { colorway: 'mint_clinic', accentColor: '', packThickness: 0.78, hasWrapStrap: false, hasFrostCrystals: false, nightMode: false, scale: 0.80 } },
        grand_max: { label: 'Jumbo Cryo Pack', values: { colorway: 'arctic_blue', accentColor: '', packThickness: 1.28, hasWrapStrap: true, hasFrostCrystals: true, nightMode: false, scale: 1.22 } },
        night_or_state: { label: 'Sub-Zero Night Glow', values: { colorway: 'arctic_blue', accentColor: '#00E5FF', packThickness: 1.05, hasWrapStrap: true, hasFrostCrystals: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Berry Cold Compress', values: { colorway: 'berry_gel', accentColor: '#FF3B6B', packThickness: 0.92, hasWrapStrap: false, hasFrostCrystals: true, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['first_aid_medkit', 'medical_bandage_roll', 'cooling_spray_can', 'clinic_thermometer'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeTaperedTube,
        makeRecessedPanel, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, mountPivotAtLocal,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['arctic_blue', 'mint_clinic', 'berry_gel'], 'arctic_blue');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const packThickness = clamp(options.packThickness, 0.75, 1.30, 1.0);
    const hasWrapStrap = options.hasWrapStrap !== undefined ? Boolean(options.hasWrapStrap) : true;
    const hasFrostCrystals = options.hasFrostCrystals !== undefined ? Boolean(options.hasFrostCrystals) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.80, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, packThickness, hasWrapStrap, hasFrostCrystals, nightMode, scale: S });

    inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags
    });

    const PALETTES = {
        arctic_blue: { gel: '#2B9BF0', pouch: '#D9F4FF', cap: '#EEF5FB', seal: '#78B7E0', strap: '#2F5278', led: '#00E5FF', frost: '#E6F7FF' },
        mint_clinic: { gel: '#2EC492', pouch: '#DDFBF0', cap: '#F4FAF7', seal: '#75C9AD', strap: '#2A5C4D', led: '#38F5B6', frost: '#E8FFF6' },
        berry_gel: { gel: '#D6457A', pouch: '#FFE0EC', cap: '#FFF5F8', seal: '#D487A5', strap: '#5C2B42', led: '#FF3B6B', frost: '#F5E6F0' }
    };
    const pal = PALETTES[colorway] || PALETTES.arctic_blue;
    const gelHex = resolveHex(accentColor, pal.gel);
    const ledHex = resolveHex(accentColor, pal.led);

    const baseFootH = 0.018 * S;
    const packW = 0.25 * S;
    const packH = 0.34 * S;
    const packD = 0.092 * S * packThickness;
    const packBotY = baseFootH * 0.65;
    const packCenterY = packBotY + packH * 0.5;
    const packTopY = packBotY + packH;
    const neckH = 0.028 * S;
    const capH = 0.030 * S;

    const L = strictLayout({
        S, packThickness, hasWrapStrap, hasFrostCrystals,
        baseFootH, packW, packH, packD, packBotY, packCenterY, packTopY,
        flangeW: packW + 0.036 * S,
        flangeH: packH + 0.022 * S,
        flangeD: 0.014 * S,
        gelW: packW * 0.84,
        gelH: packH * 0.82,
        gelD: packD * 0.72,
        rNeck: 0.030 * S,
        neckH,
        rCap: 0.042 * S,
        capH,
        capBaseY: packTopY + neckH - 0.006 * S,
        capTopY: packTopY + neckH + capH,
        strapY: packBotY + packH * 0.30,
        strapH: 0.058 * S,
        tempY: packTopY - 0.046 * S
    });

    const matPouch = makeMat('mat_icepack_pouch', 'glass_clear', {
        color: pal.pouch, roughness: 0.12, metalness: 0.08,
        transparent: true, opacity: 0.40, side: THREE.FrontSide, depthWrite: false
    });
    const matGel = makeMat('mat_icepack_gel', 'emissive_core', {
        color: gelHex, roughness: 0.14, metalness: 0.04,
        emissive: gelHex, emissiveIntensity: nightMode ? 0.48 : 0.08,
        dayEmissive: gelHex, dayEmissiveIntensity: 0.08,
        nightEmissive: gelHex, nightEmissiveIntensity: 0.48, nightUseAccent: true
    });
    const matCap = makeMat('mat_icepack_cap', 'primary_surface', {
        color: pal.cap, roughness: 0.42, metalness: 0.05
    });
    const matSeal = makeMat('mat_icepack_seal', 'secondary_trim', {
        color: pal.seal, roughness: 0.56, metalness: 0.02, microKind: 'rubber'
    });
    const matStrap = makeMat('mat_icepack_strap', 'cloth_accent', {
        color: pal.strap, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matHardware = makeMat('mat_icepack_hardware', 'metal_hardware', {
        color: '#B8C4D0', roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
    });
    const matDarkTrim = makeMat('mat_icepack_dark', 'secondary_trim', {
        color: '#3A414A', roughness: 0.48, metalness: 0.18
    });
    const matLed = makeMat('mat_icepack_led', 'emissive_core', {
        color: ledHex, roughness: 0.16, metalness: 0.06,
        emissive: ledHex, emissiveIntensity: nightMode ? 1.55 : 0.38,
        dayEmissive: ledHex, dayEmissiveIntensity: 0.38,
        nightEmissive: ledHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matFrost = makeMat('mat_icepack_frost', 'stone_mineral', {
        color: pal.frost, roughness: 0.18, metalness: 0.08
    });

    const decalFront = makeCanvasDecal('decal_icepack_front', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = 'rgba(255, 255, 255, 0.92)';
        ctx.beginPath();
        ctx.roundRect(w * 0.08, h * 0.08, w * 0.84, h * 0.84, w * 0.14);
        ctx.fill();
        ctx.strokeStyle = '#2B9BF0';
        ctx.lineWidth = w * 0.028;
        ctx.stroke();

        const cx = w * 0.5;
        const cy = h * 0.42;
        const rArm = w * 0.20;
        ctx.strokeStyle = '#1D78C1';
        ctx.lineWidth = w * 0.036;
        ctx.lineCap = 'round';
        for (let i = 0; i < 6; i++) {
            const a = (i * Math.PI) / 3;
            const ca = Math.cos(a), sa = Math.sin(a);
            ctx.beginPath();
            ctx.moveTo(cx, cy);
            ctx.lineTo(cx + ca * rArm, cy + sa * rArm);
            ctx.stroke();
            const bx = cx + ca * rArm * 0.62;
            const by = cy + sa * rArm * 0.62;
            for (const sgn of [-1, 1]) {
                const ba = a + sgn * 0.68;
                ctx.beginPath();
                ctx.moveTo(bx, by);
                ctx.lineTo(bx + Math.cos(ba) * rArm * 0.34, by + Math.sin(ba) * rArm * 0.34);
                ctx.stroke();
            }
        }
        ctx.fillStyle = '#E03B4B';
        ctx.fillRect(cx - w * 0.075, cy - w * 0.024, w * 0.15, w * 0.048);
        ctx.fillRect(cx - w * 0.024, cy - w * 0.075, w * 0.048, w * 0.15);

        ctx.fillStyle = '#1B3A57';
        ctx.font = `bold ${Math.round(w * 0.11)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('COLD PACK', w * 0.5, h * 0.77, w * 0.74);
    }, { size: 512, roughness: 0.38, metalness: 0.02 });

    const decalBack = makeCanvasDecal('decal_icepack_back', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = 'rgba(244, 250, 255, 0.88)';
        ctx.beginPath();
        ctx.roundRect(w * 0.10, h * 0.10, w * 0.80, h * 0.80, w * 0.12);
        ctx.fill();
        ctx.strokeStyle = '#52789A';
        ctx.lineWidth = w * 0.024;
        ctx.stroke();

        ctx.fillStyle = '#1D5B8A';
        ctx.font = `bold ${Math.round(w * 0.14)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('-4°C', w * 0.5, h * 0.34, w * 0.68);

        ctx.fillStyle = '#334E68';
        ctx.font = `bold ${Math.round(w * 0.085)}px sans-serif`;
        ctx.fillText('REUSABLE GEL', w * 0.5, h * 0.58, w * 0.70);
        ctx.fillText('15 MIN MAX', w * 0.5, h * 0.74, w * 0.70);
    }, { size: 512, roughness: 0.42, metalness: 0.02 });

    const decalCapTop = makeCanvasDecal('decal_icepack_cap_top', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#E8F6FF';
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.46, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#2B9BF0';
        ctx.lineWidth = w * 0.045;
        ctx.stroke();
        ctx.strokeStyle = '#1D78C1';
        ctx.lineWidth = w * 0.05;
        ctx.lineCap = 'round';
        for (let i = 0; i < 6; i++) {
            const a = (i * Math.PI) / 3;
            ctx.beginPath();
            ctx.moveTo(w * 0.5, h * 0.5);
            ctx.lineTo(w * 0.5 + Math.cos(a) * w * 0.28, h * 0.5 + Math.sin(a) * w * 0.28);
            ctx.stroke();
        }
    }, { size: 256, clipCircle: true, roughness: 0.34, metalness: 0.04 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.arctic_blue;
        const gHex = rHex(applied.accentColor, p.gel);
        const lHex = rHex(applied.accentColor, p.led);
        if (matByName.mat_icepack_pouch) matByName.mat_icepack_pouch.color.set(p.pouch);
        if (matByName.mat_icepack_cap) matByName.mat_icepack_cap.color.set(p.cap);
        if (matByName.mat_icepack_seal) matByName.mat_icepack_seal.color.set(p.seal);
        if (matByName.mat_icepack_strap) matByName.mat_icepack_strap.color.set(p.strap);
        if (matByName.mat_icepack_frost) matByName.mat_icepack_frost.color.set(p.frost);
        if (matByName.mat_icepack_gel) {
            matByName.mat_icepack_gel.color.set(gHex);
            setDayEmissive(matByName.mat_icepack_gel, gHex, 0.08);
            setNightEmissive(matByName.mat_icepack_gel, gHex, 0.48);
        }
        if (matByName.mat_icepack_led) {
            matByName.mat_icepack_led.color.set(lHex);
            setDayEmissive(matByName.mat_icepack_led, lHex, 0.38);
            setNightEmissive(matByName.mat_icepack_led, lHex, 1.55);
        }
    });

    const corePivot = mountPivotAtLocal('core_pivot', animGroup, [0, L.packCenterY, 0], {
        role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ',
        axes: ['y'], limitsDeg: { y: [-15, 15] }
    });

    const baseFootGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.flangeW * 0.90, L.baseFootH, L.packD * 0.88, 0.006 * S, 2, 2.4));
    const baseFoot = markNamedPart(makeMesh('icepack_base_foot', baseFootGeo, matSeal));
    baseFoot.position.set(0, L.baseFootH * 0.5, 0);
    animGroup.add(baseFoot);
    baseFootGeo.dispose();

    const flangeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.flangeW, L.flangeH, L.flangeD, 0.006 * S, 2, 2.5));
    const flangeMesh = markNamedPart(makeMesh('icepack_seal_flange', flangeGeo, matSeal));
    flangeMesh.position.set(0, L.packCenterY, 0);
    animGroup.add(flangeMesh);
    flangeGeo.dispose();

    const crimpGeo = makeRoundedBox(0.012 * S, 0.022 * S, L.flangeD + 0.005 * S, 0.002 * S, 1, 2.3);
    for (const [sIdx, sgn] of [-1, 1].entries()) {
        const tag = sgn > 0 ? 'l' : 'r';
        for (let i = 0; i < 3; i++) {
            const cy = L.packBotY + L.packH * (0.22 + i * 0.28);
            const rib = makeMesh(`icepack_crimp_rib_${tag}_${i + 1}`, crimpGeo, matCap);
            rib.position.set(sgn * (L.flangeW * 0.5 - 0.009 * S), cy, 0);
            animGroup.add(rib);
        }
        void sIdx;
    }
    crimpGeo.dispose();

    const gelGeo = makeRoundedBox(L.gelW, L.gelH, L.gelD, 0.028 * S, 2, 2.35);
    const gelCore = markNamedPart(makeMesh('icepack_gel_core', gelGeo, matGel, false));
    gelCore.position.set(0, 0, 0);
    corePivot.add(gelCore);
    gelGeo.dispose();

    const baffleGeo = makeRoundedBox(L.gelW * 0.62, 0.018 * S, 0.016 * S, 0.007 * S, 1, 2.3);
    for (const [fIdx, zSgn] of [1, -1].entries()) {
        for (let j = 0; j < 2; j++) {
            const by = (j === 0 ? -0.055 : 0.055) * S;
            const baf = makeMesh(`icepack_gel_baffle_${fIdx * 2 + j + 1}`, baffleGeo, matGel, false);
            baf.position.set(0, by, zSgn * (L.gelD * 0.5 - 0.003 * S));
            corePivot.add(baf);
        }
    }
    baffleGeo.dispose();

    const pouchGeo = makeRoundedBox(L.packW, L.packH, L.packD, 0.034 * S, 2, 2.30);
    const pouchMesh = markNamedPart(makeMesh('icepack_outer_pouch', pouchGeo, matPouch, false));
    pouchMesh.position.set(0, L.packCenterY, 0);
    animGroup.add(pouchMesh);
    pouchGeo.dispose();

    const neckGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.packTopY - 0.016 * S],
        [L.rNeck * 1.25, L.packTopY - 0.014 * S],
        [L.rNeck * 1.18, L.packTopY + 0.008 * S],
        [L.rNeck, L.packTopY + L.neckH],
        [0, L.packTopY + L.neckH]
    ], 16));
    animGroup.add(markNamedPart(makeMesh('icepack_neck_collar', neckGeo, matHardware)));
    neckGeo.dispose();

    const capGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.capBaseY],
        [L.rCap, L.capBaseY],
        [L.rCap, L.capTopY - 0.006 * S],
        [L.rCap * 0.90, L.capTopY],
        [0, L.capTopY]
    ], 18));
    const capMesh = markNamedPart(makeMesh('icepack_cap_body', capGeo, matCap));
    animGroup.add(capMesh);
    capGeo.dispose();

    const capRibGeo = makeRoundedBox(0.008 * S, L.capH * 0.72, 0.009 * S, 0.002 * S, 1, 2.2);
    for (let i = 0; i < 6; i++) {
        const ang = (i * Math.PI) / 3;
        const rib = makeMesh(`icepack_cap_rib_${i + 1}`, capRibGeo, matSeal);
        rib.position.set(Math.cos(ang) * (L.rCap - 0.001 * S), L.capBaseY + L.capH * 0.48, Math.sin(ang) * (L.rCap - 0.001 * S));
        rib.rotation.y = -ang;
        animGroup.add(rib);
    }
    capRibGeo.dispose();

    const loopPts = [
        [-0.082 * S, L.packTopY - 0.004 * S, 0],
        [-0.086 * S, L.capTopY + 0.012 * S, 0],
        [-0.048 * S, L.capTopY + 0.032 * S, 0],
        [0, L.capTopY + 0.036 * S, 0],
        [0.048 * S, L.capTopY + 0.032 * S, 0],
        [0.086 * S, L.capTopY + 0.012 * S, 0],
        [0.082 * S, L.packTopY - 0.004 * S, 0]
    ];
    const loopGeo = bakeConvexEdgeHighlight(makeTaperedTube(loopPts, 0.0075 * S, 16, 8, { profile: 'strap', aspect: 1.45, normalHint: [0, 0, 1] }));
    animGroup.add(markNamedPart(makeMesh('icepack_hang_loop', loopGeo, matCap)));
    loopGeo.dispose();

    const tempGeo = makeRecessedPanel(0.056 * S, 0.024 * S, 0.014 * S, 0.005 * S, 0.006 * S, 0.002 * S, { upAxis: '+z' });
    const tempHousing = markNamedPart(makeMesh('icepack_temp_housing', tempGeo, matDarkTrim));
    tempHousing.position.set(0, L.tempY, L.packD * 0.5 - 0.002 * S);
    animGroup.add(tempHousing);
    tempGeo.dispose();

    const ledGeo = makeRoundedBox(0.038 * S, 0.009 * S, 0.005 * S, 0.002 * S, 1, 2.2);
    const ledBar = markNamedPart(makeMesh('icepack_temp_led', ledGeo, matLed, false));
    ledBar.position.set(0, L.tempY, L.packD * 0.5 + 0.002 * S);
    animGroup.add(ledBar);
    ledGeo.dispose();

    if (hasWrapStrap) {
        const sx = L.flangeW * 0.5 + 0.008 * S;
        const sz = L.packD * 0.5 + 0.009 * S;
        const strapPts = [
            [-sx, L.strapY, -sz * 0.72],
            [0, L.strapY, -sz],
            [sx, L.strapY, -sz * 0.72],
            [sx, L.strapY, sz * 0.72],
            [0, L.strapY, sz],
            [-sx, L.strapY, sz * 0.72]
        ];
        const strapGeo = makeTaperedTube(strapPts, L.strapH * 0.5, 24, 8, {
            profile: 'strap', aspect: 0.24, closed: true, normalHint: [0, 1, 0]
        });
        animGroup.add(markNamedPart(makeMesh('icepack_wrap_strap', strapGeo, matStrap)));
        strapGeo.dispose();

        const dRingPts = [
            [-sx - 0.002 * S, L.strapY - L.strapH * 0.44, -0.022 * S],
            [-sx - 0.012 * S, L.strapY - L.strapH * 0.44, 0.022 * S],
            [-sx - 0.012 * S, L.strapY + L.strapH * 0.44, 0.022 * S],
            [-sx - 0.002 * S, L.strapY + L.strapH * 0.44, -0.022 * S]
        ];
        const dRingGeo = bakeConvexEdgeHighlight(makeTaperedTube(dRingPts, 0.0055 * S, 14, 8, { closed: true }));
        animGroup.add(markNamedPart(makeMesh('icepack_strap_d_ring', dRingGeo, matHardware)));
        dRingGeo.dispose();

        const tabGeo = makeRoundedBox(0.088 * S, L.strapH * 0.78, 0.010 * S, 0.003 * S, 1, 2.3);
        const tabMesh = makeMesh('icepack_strap_velcro_tab', tabGeo, matDarkTrim);
        tabMesh.position.set(0.022 * S, L.strapY, -sz - 0.006 * S);
        animGroup.add(tabMesh);
        tabGeo.dispose();

        const rRivet = 0.006 * S;
        const rivetGeo = new THREE.CylinderGeometry(rRivet, rRivet, 0.008 * S, 8);
        for (const [rIdx, rx] of [-0.028 * S, 0.052 * S].entries()) {
            const riv = makeMesh(`icepack_strap_rivet_${rIdx + 1}`, rivetGeo, matHardware);
            riv.rotation.x = Math.PI * 0.5;
            riv.position.set(rx, L.strapY, -sz - 0.010 * S);
            animGroup.add(riv);
        }
        rivetGeo.dispose();
    }

    if (hasFrostCrystals) {
        const crystalDefs = [
            { name: 'icepack_frost_crystal_1', pos: [L.flangeW * 0.44, L.packTopY - 0.016 * S, L.flangeD * 0.45], scale: [0.022, 0.044, 0.020], rot: [0.18, 0.35, -0.48] },
            { name: 'icepack_frost_crystal_2', pos: [L.flangeW * 0.38, L.packTopY - 0.006 * S, -L.flangeD * 0.40], scale: [0.016, 0.032, 0.016], rot: [-0.22, -0.45, -0.26] },
            { name: 'icepack_frost_crystal_3', pos: [-L.flangeW * 0.43, L.packBotY + 0.028 * S, L.packD * 0.34], scale: [0.020, 0.036, 0.018], rot: [0.28, 0.60, 0.55] },
            { name: 'icepack_frost_crystal_4', pos: [L.flangeW * 0.40, L.packBotY + 0.024 * S, -L.packD * 0.32], scale: [0.018, 0.034, 0.018], rot: [-0.24, -0.35, -0.52] }
        ];
        const rawCrys = new THREE.OctahedronGeometry(1, 0);
        const crysGeo = bakeConvexEdgeHighlight(makeFaceted(rawCrys));
        for (const cd of crystalDefs) {
            const cm = makeMesh(cd.name, crysGeo, matFrost);
            cm.position.set(cd.pos[0], cd.pos[1], cd.pos[2]);
            cm.scale.set(cd.scale[0] * S, cd.scale[1] * S, cd.scale[2] * S);
            cm.rotation.set(cd.rot[0] + (rand() - 0.5) * 0.08, cd.rot[1], cd.rot[2]);
            animGroup.add(cm);
        }
        crysGeo.dispose();
    }

    mountSurfaceDecal('decal_icepack_front', pouchMesh, decalFront, [0.108 * S, 0.108 * S], {
        face: '+z', surfaceOffset: 0.0045, offsetUV: [0, 0.034 * S], conformToSurface: 'auto'
    });
    mountSurfaceDecal('decal_icepack_back', pouchMesh, decalBack, [0.102 * S, 0.102 * S], {
        face: '-z', surfaceOffset: 0.0045, offsetUV: [0, 0.034 * S], conformToSurface: 'auto'
    });
    mountSurfaceDecal('decal_icepack_cap_top', capMesh, decalCapTop, [0.062 * S, 0.062 * S], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0035
    });

    addSocket('pickup_center', animGroup, [0, L.packCenterY, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_icepack_main', type: 'box', parentNode: animGroup, layer: 'pickup' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}