// Asset: ceramic_flush_toilet | Pack: interior | OpenPoly3D V1.0 Recipe
// Ergonomic ceramic flush toilet with hinged lid/seat, flush lever, rear supply plumbing, and optional smart bidet panel.
export const meta = {
    id: 'ceramic_flush_toilet',
    name: 'Ceramic Flush Toilet',
    pack: 'interior',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.48, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['seating_fixture', 'openable_lid', 'interactive_flush'],
    sceneTags: ['toilet', 'bathroom', 'ceramic', 'furniture', 'interior', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'porcelain_chrome', options: ['porcelain_chrome', 'ivory_brass', 'slate_matte'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        tankHeight: { type: 'number', group: 'proportion', default: 0.38, min: 0.30, max: 0.48, step: 0.06 },
        hasBidetPanel: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Porcelain Chrome Smart Toilet', values: { colorway: 'porcelain_chrome', accentColor: '', tankHeight: 0.38, hasBidetPanel: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Classic Toilet', values: { colorway: 'porcelain_chrome', accentColor: '', tankHeight: 0.30, hasBidetPanel: false, openAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Tall Ivory Brass Open', values: { colorway: 'ivory_brass', accentColor: '', tankHeight: 0.48, hasBidetPanel: true, openAmount: 0.8, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Slate Night-Light Active', values: { colorway: 'slate_matte', accentColor: '#00E5FF', tankHeight: 0.40, hasBidetPanel: true, openAmount: 0.6, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Classic Ivory Brass', values: { colorway: 'ivory_brass', accentColor: '#FF9E2C', tankHeight: 0.42, hasBidetPanel: false, openAmount: 0.2, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['bathroom_vanity_sink', 'ceramic_bathtub_clawfoot', 'wall_mirror_cabinet', 'towel_warmer_rack'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, makeGroup,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile,
        makeTaperedTube, makeStrutBetween, makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['porcelain_chrome', 'ivory_brass', 'slate_matte'], 'porcelain_chrome');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const tankHeight = clamp(options.tankHeight, 0.30, 0.48, 0.38);
    const hasBidetPanel = options.hasBidetPanel !== undefined ? Boolean(options.hasBidetPanel) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, tankHeight, hasBidetPanel, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        porcelain_chrome: { ceramic: '#F4F7FA', seat: '#EBF0F5', metal: '#C6D0DA', rubber: '#3B424C', water: '#7AD6EC', glow: '#00E5FF', panel: '#2A313C' },
        ivory_brass: { ceramic: '#F6EFE0', seat: '#EDE2CE', metal: '#D4A24C', rubber: '#4E443A', water: '#82D8E4', glow: '#FF9E2C', panel: '#3C342B' },
        slate_matte: { ceramic: '#4B5360', seat: '#383F4A', metal: '#B8C4D0', rubber: '#22272F', water: '#66C8E0', glow: '#00E5FF', panel: '#1D222A' }
    };
    const pal = PALETTES[colorway] || PALETTES.porcelain_chrome;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        smoothness: roleProfile.smoothness || 2.45,
        plinthH: 0.044 * S,
        rimY: 0.40 * S,
        seatThick: 0.022 * S,
        lidThick: 0.020 * S,
        seatTopY: 0.428 * S,
        bowlZ: 0.075 * S,
        bowlRx: 0.172 * S,
        bowlRz: 0.228 * S,
        waterY: 0.256 * S,
        tankW: 0.39 * S,
        tankH: tankHeight * S,
        tankD: 0.19 * S,
        tankBaseY: 0.39 * S,
        tankZ: -0.23 * S,
        tankLidH: 0.036 * S,
        tankTopY: (0.39 + tankHeight + 0.036) * S,
        hingeZ: -0.105 * S,
        hingeY: 0.416 * S,
        hasBidetPanel
    });

    const isMatteSlate = colorway === 'slate_matte';
    const matCeramic = makeMat('mat_toilet_ceramic', 'primary_surface', {
        color: pal.ceramic,
        roughness: isMatteSlate ? 0.44 : 0.18,
        metalness: 0.03,
        clearcoat: isMatteSlate ? 0.15 : 0.70,
        clearcoatRoughness: 0.12
    });
    const matSeat = makeMat('mat_toilet_seat', 'secondary_trim', {
        color: pal.seat,
        roughness: 0.34,
        metalness: 0.02,
        clearcoat: 0.35,
        clearcoatRoughness: 0.20
    });
    const matMetal = makeMat('mat_toilet_metal', 'metal_hardware', {
        color: pal.metal,
        roughness: 0.22,
        metalness: 0.56,
        hdrMetalness: 0.92
    });
    const matRubber = makeMat('mat_toilet_rubber', 'stone_mineral', {
        color: pal.rubber,
        roughness: 0.88,
        metalness: 0.02,
        microKind: 'rubber'
    });
    const matPanel = makeMat('mat_toilet_panel', 'secondary_trim', {
        color: pal.panel,
        roughness: 0.42,
        metalness: 0.08
    });
    const matWater = makeMat('mat_toilet_water', 'glass_clear', {
        color: pal.water,
        roughness: 0.08,
        metalness: 0.10,
        transparent: true,
        opacity: 0.72,
        depthWrite: false
    });
    const matGlow = makeMat('mat_toilet_glow', 'emissive_core', {
        color: glowHex,
        roughness: 0.12,
        metalness: 0.05,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.55 : 0.22,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const matBidetDecal = makeCanvasDecal('mat_toilet_bidet_ui', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#1E2530';
        ctx.fillRect(10, 10, w - 20, h - 20);
        ctx.strokeStyle = '#5B6B82';
        ctx.lineWidth = 4;
        ctx.strokeRect(14, 14, w - 28, h - 28);
        const cols = ['#00E5FF', '#56D68B', '#FFB347'];
        const labels = ['WASH', 'DRY', 'ECO'];
        for (let i = 0; i < 3; i++) {
            const cx = 56 + i * 72;
            ctx.beginPath();
            ctx.arc(cx, 106, 22, 0, Math.PI * 2);
            ctx.fillStyle = cols[i];
            ctx.fill();
            ctx.fillStyle = '#E8F0F8';
            ctx.font = 'bold 20px sans-serif';
            ctx.textAlign = 'center';
            ctx.fillText(labels[i], cx, 166, 62);
        }
        ctx.fillStyle = '#9FB2C8';
        ctx.font = 'bold 18px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('SMART BIDET', w * 0.5, 52, w - 40);
    }, { width: 256, height: 210, roughness: 0.22, metalness: 0.05, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive, setBasePbr }) => {
        const p = PALETTES[applied.colorway] || PALETTES.porcelain_chrome;
        const g = rHex(applied.accentColor, p.glow);
        const matte = applied.colorway === 'slate_matte';
        if (matByName.mat_toilet_ceramic) {
            matByName.mat_toilet_ceramic.color.set(p.ceramic);
            setBasePbr(matByName.mat_toilet_ceramic, { roughness: matte ? 0.44 : 0.18, metalness: 0.03 });
        }
        if (matByName.mat_toilet_seat) matByName.mat_toilet_seat.color.set(p.seat);
        if (matByName.mat_toilet_metal) matByName.mat_toilet_metal.color.set(p.metal);
        if (matByName.mat_toilet_rubber) matByName.mat_toilet_rubber.color.set(p.rubber);
        if (matByName.mat_toilet_panel) matByName.mat_toilet_panel.color.set(p.panel);
        if (matByName.mat_toilet_water) matByName.mat_toilet_water.color.set(p.water);
        if (matByName.mat_toilet_glow) {
            matByName.mat_toilet_glow.color.set(g);
            setDayEmissive(matByName.mat_toilet_glow, g, 0.22);
            setNightEmissive(matByName.mat_toilet_glow, g, 1.55);
        }
    });

    const makeOvalPts = (rx, rz, segs = 24, zBias = 0) => {
        const pts = [];
        for (let i = 0; i < segs; i++) {
            const a = (i / segs) * Math.PI * 2;
            const c = Math.cos(a);
            const s = Math.sin(a);
            const rearFlatten = s < 0 ? 0.88 : 1.0;
            pts.push([c * rx, s * rz * rearFlatten + zBias]);
        }
        return pts;
    };

    const bowlGroup = makeGroup('toilet_bowl_assembly');
    const tankGroup = makeGroup('toilet_tank_assembly');
    animGroup.add(bowlGroup, tankGroup);

    // 1. Base Plinth, Floor Bolt Caps, Pedestal Neck & Rear Trapway Shroud
    const plinthPts = makeOvalPts(0.148 * S, 0.235 * S, 24, 0);
    const plinthGeo = makeBeveledExtrude(plinthPts, L.plinthH, 0.010 * S, { axis: 'y', bevelSegments: 2 });
    const basePlinth = markNamedPart(makeMesh('toilet_base_plinth', plinthGeo, matCeramic));
    basePlinth.position.set(0, L.plinthH * 0.5, -0.025 * S);
    bowlGroup.add(basePlinth);

    const boltCapGeo = makeLatheProfile([[0, 0], [0.016 * S, 0], [0.016 * S, 0.010 * S], [0.011 * S, 0.022 * S], [0, 0.024 * S]], 10);
    for (const sgn of [-1, 1]) {
        const cap = makeMesh(`toilet_bolt_cap_${sgn > 0 ? 'l' : 'r'}`, boltCapGeo, matMetal);
        cap.position.set(sgn * 0.118 * S, L.plinthH - 0.004 * S, -0.02 * S);
        bowlGroup.add(cap);
    }
    boltCapGeo.dispose();

    const neckGeo = makeLatheProfile([
        [0, 0.032 * S],
        [0.132 * S, 0.032 * S],
        [0.116 * S, 0.075 * S],
        [0.092 * S, 0.155 * S],
        [0.112 * S, 0.245 * S],
        [0, 0.245 * S]
    ], 18, [0.90, 1.0, 1.24]);
    const pedestalNeck = markNamedPart(makeMesh('toilet_pedestal_neck', neckGeo, matCeramic));
    pedestalNeck.position.set(0, 0, -0.015 * S);
    bowlGroup.add(pedestalNeck);

    const trapShroud = makeMesh('toilet_trapway_shroud', makeRoundedBox(0.18 * S, 0.27 * S, 0.22 * S, 0.032 * S, 2, 2.35), matCeramic);
    trapShroud.position.set(0, 0.165 * S, -0.145 * S);
    bowlGroup.add(trapShroud);

    // 2. Double-Walled Hollow Ceramic Bowl & Glossy Water Pool
    const bowlGeo = makeLatheProfile([
        [0, 0.205 * S],
        [0.056 * S, 0.208 * S],
        [0.098 * S, 0.248 * S],
        [0.128 * S, 0.318 * S],
        [0.142 * S, 0.376 * S],
        [0.164 * S, 0.400 * S],
        [0.194 * S, 0.396 * S],
        [0.198 * S, 0.374 * S],
        [0.186 * S, 0.312 * S],
        [0.152 * S, 0.238 * S],
        [0.106 * S, 0.172 * S],
        [0, 0.165 * S]
    ], 24, [0.87, 1.0, 1.15]);
    const bowlMesh = markNamedPart(makeMesh('toilet_bowl_outer', bowlGeo, matCeramic));
    bowlMesh.position.set(0, 0, L.bowlZ);
    bowlGroup.add(bowlMesh);

    const waterGeo = makeLatheProfile([
        [0, 0.244 * S],
        [0.094 * S, 0.248 * S],
        [0.104 * S, 0.256 * S],
        [0, 0.258 * S]
    ], 18, [0.87, 1.0, 1.15]);
    const waterMesh = markNamedPart(makeMesh('toilet_bowl_water', waterGeo, matWater, false));
    waterMesh.position.set(0, 0, L.bowlZ);
    bowlGroup.add(waterMesh);

    // 3. Rear Bridge Deck, Cistern Tank, Lid, Recessed Back Panel & Dual-Flush Buttons
    const tankDeck = makeMesh('toilet_tank_deck', makeRoundedBox(0.32 * S, 0.068 * S, 0.28 * S, 0.022 * S, 2, 2.4), matCeramic);
    tankDeck.position.set(0, L.tankBaseY - 0.022 * S, -0.175 * S);
    tankGroup.add(tankDeck);

    const tankBody = markNamedPart(makeMesh('toilet_tank_body', makeRoundedBox(L.tankW, L.tankH, L.tankD, 0.032 * S, 2, L.smoothness, 0.96), matCeramic));
    tankBody.position.set(0, L.tankBaseY + L.tankH * 0.5, L.tankZ);
    tankGroup.add(tankBody);

    const tankLid = markNamedPart(makeMesh('toilet_tank_lid', bakeConvexEdgeHighlight(makeRoundedBox(L.tankW + 0.024 * S, L.tankLidH, L.tankD + 0.024 * S, 0.014 * S, 2, 2.5)), matCeramic));
    tankLid.position.set(0, L.tankBaseY + L.tankH + L.tankLidH * 0.5 - 0.004 * S, L.tankZ);
    tankGroup.add(tankLid);

    const rearServicePanel = makeMesh('toilet_tank_rear_panel', makeRecessedPanel(L.tankW * 0.68, L.tankH * 0.58, 0.018 * S, 0.022 * S, 0.010 * S, 0.005 * S), matCeramic);
    rearServicePanel.rotation.y = Math.PI;
    rearServicePanel.position.set(0, L.tankBaseY + L.tankH * 0.52, L.tankZ - L.tankD * 0.5 - 0.003 * S);
    tankGroup.add(rearServicePanel);

    const flushBezelGeo = makeLatheProfile([[0, 0], [0.034 * S, 0], [0.034 * S, 0.010 * S], [0.028 * S, 0.015 * S], [0, 0.015 * S]], 16);
    const flushBezel = markNamedPart(makeMesh('toilet_flush_bezel', flushBezelGeo, matMetal));
    flushBezel.position.set(0, L.tankTopY - 0.004 * S, L.tankZ);
    const flushBtnHalf = makeMesh('toilet_flush_btn_half', makeRoundedBox(0.018 * S, 0.014 * S, 0.038 * S, 0.005 * S, 1, 2.5), matMetal);
    flushBtnHalf.position.set(-0.011 * S, L.tankTopY + 0.009 * S, L.tankZ);
    const flushBtnFull = makeMesh('toilet_flush_btn_full', makeRoundedBox(0.022 * S, 0.016 * S, 0.042 * S, 0.005 * S, 1, 2.5), matMetal);
    flushBtnFull.position.set(0.012 * S, L.tankTopY + 0.010 * S, L.tankZ);
    tankGroup.add(flushBezel, flushBtnHalf, flushBtnFull);

    // 4. Side Flush Lever (Articulated Joint)
    const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [L.tankW * 0.5 - 0.006 * S, L.tankBaseY + L.tankH - 0.065 * S, L.tankZ + L.tankD * 0.22], {
        role: 'flush_lever', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-35, 0] }
    }));
    const roseGeo = makeLatheProfile([[0, 0], [0.018 * S, 0], [0.018 * S, 0.012 * S], [0.012 * S, 0.018 * S], [0, 0.018 * S]], 12);
    const leverRose = makeMesh('toilet_lever_rose', roseGeo, matMetal);
    leverRose.rotation.z = -Math.PI * 0.5;
    leverPivot.add(leverRose);
    makeStrutBetween('toilet_lever_arm', [0.010 * S, 0, 0], [0.036 * S, 0, 0.056 * S], 0.006 * S, matMetal, { parent: leverPivot, embed: 0.006 * S });
    const leverPaddle = markNamedPart(makeMesh('toilet_lever_paddle', bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, 0.022 * S, 0.052 * S, 0.006 * S, 1, 2.5)), matMetal));
    leverPaddle.position.set(0.038 * S, 0, 0.072 * S);
    leverPivot.add(leverPaddle);
    roseGeo.dispose();

    // 5. Rear Angle Shutoff Valve & Braided Supply Hose (Back-3/4 Polish)
    const valveX = 0.135 * S;
    const valveY = 0.16 * S;
    const valveZ = -0.315 * S;
    const flangeGeo = makeLatheProfile([[0, 0], [0.028 * S, 0], [0.024 * S, 0.010 * S], [0.012 * S, 0.014 * S], [0, 0.014 * S]], 12);
    const shutoffFlange = makeMesh('toilet_shutoff_flange', flangeGeo, matMetal);
    shutoffFlange.rotation.x = Math.PI * 0.5;
    shutoffFlange.position.set(valveX, valveY, valveZ - 0.012 * S);
    const shutoffValve = markNamedPart(makeMesh('toilet_shutoff_valve', makeRoundedBox(0.028 * S, 0.034 * S, 0.044 * S, 0.008 * S, 1, 2.5), matMetal));
    shutoffValve.position.set(valveX, valveY, valveZ + 0.016 * S);
    const shutoffHandle = makeMesh('toilet_shutoff_handle', makeRoundedBox(0.042 * S, 0.014 * S, 0.012 * S, 0.004 * S, 1, 2.5), matMetal);
    shutoffHandle.position.set(valveX, valveY, valveZ + 0.044 * S);
    const supplyHoseGeo = makeTaperedTube([
        [valveX, valveY + 0.014 * S, valveZ + 0.018 * S],
        [valveX + 0.022 * S, valveY + 0.095 * S, valveZ + 0.028 * S],
        [valveX - 0.006 * S, L.tankBaseY - 0.065 * S, L.tankZ - 0.02 * S],
        [valveX - 0.024 * S, L.tankBaseY + 0.010 * S, L.tankZ]
    ], 0.0085 * S, 14, 8);
    const supplyHose = markNamedPart(makeMesh('toilet_supply_hose', supplyHoseGeo, matRubber));
    tankGroup.add(shutoffFlange, shutoffValve, shutoffHandle, supplyHose);
    flangeGeo.dispose();

    // 6. Chrome Hinge Bar & Articulated Seat / Lid Hierarchy
    const hingeBar = markNamedPart(makeMesh('toilet_hinge_bar', makeRoundedBox(0.21 * S, 0.022 * S, 0.030 * S, 0.008 * S, 2, 2.5), matMetal));
    hingeBar.position.set(0, L.rimY + 0.008 * S, L.hingeZ);
    bowlGroup.add(hingeBar);

    const knuckleGeo = makeLatheProfile([[0, -0.014 * S], [0.013 * S, -0.014 * S], [0.013 * S, 0.014 * S], [0, 0.014 * S]], 10);
    for (const sgn of [-1, 1]) {
        const kn = makeMesh(`toilet_hinge_knuckle_${sgn > 0 ? 'l' : 'r'}`, knuckleGeo, matMetal);
        kn.rotation.z = Math.PI * 0.5;
        kn.position.set(sgn * 0.082 * S, L.hingeY, L.hingeZ);
        bowlGroup.add(kn);
    }
    knuckleGeo.dispose();

    const seatPivot = markNamedPart(mountPivotAtLocal('seat_pivot', animGroup, [0, L.hingeY - 0.004 * S, L.hingeZ], {
        role: 'seat_hinge', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-80, 0] }, defaultOpenRatio: 0
    }));
    const seatOff = makeOffsetGroup(seatPivot, 'seat_open_offset', { rot: [0, 0, 0] });

    const seatOuterPts = makeOvalPts(L.bowlRx + 0.008 * S, L.bowlRz + 0.008 * S, 24, 0);
    const seatInnerPts = makeOvalPts(L.bowlRx * 0.62, L.bowlRz * 0.64, 20, 0.010 * S).reverse();
    const seatRingGeo = makeBeveledExtrude(seatOuterPts, L.seatThick, 0.008 * S, { axis: 'y', bevelSegments: 2, holes: [seatInnerPts] });
    const seatRing = markNamedPart(makeMesh('toilet_seat_ring', seatRingGeo, matSeat));
    seatRing.position.set(0, 0.004 * S, L.bowlZ - L.hingeZ);
    seatOff.add(seatRing);

    const bumperPositions = [
        ['fl', 0.115 * S, L.bowlZ - L.hingeZ + 0.135 * S],
        ['fr', -0.115 * S, L.bowlZ - L.hingeZ + 0.135 * S],
        ['bl', 0.125 * S, L.bowlZ - L.hingeZ - 0.085 * S],
        ['br', -0.125 * S, L.bowlZ - L.hingeZ - 0.085 * S]
    ];
    const bumperGeo = makeRoundedBox(0.018 * S, 0.008 * S, 0.028 * S, 0.003 * S, 1, 2.5);
    for (const [tag, bx, bz] of bumperPositions) {
        const bp = makeMesh(`toilet_seat_bumper_${tag}`, bumperGeo, matRubber);
        bp.position.set(bx, -L.seatThick * 0.5 + 0.002 * S, bz);
        seatOff.add(bp);
    }
    bumperGeo.dispose();

    const lidOpenRad = -openAmount * (82 * Math.PI / 180);
    const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.hingeY + 0.014 * S, L.hingeZ], {
        role: 'lid_hinge', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-85, 0] }, defaultOpenRatio: openAmount
    }));
    const lidOff = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [lidOpenRad, 0, 0] });

    const lidOuterPts = makeOvalPts(L.bowlRx + 0.010 * S, L.bowlRz + 0.010 * S, 24, 0);
    const lidGeo = makeBeveledExtrude(lidOuterPts, L.lidThick, 0.008 * S, { axis: 'y', bevelSegments: 2 });
    const lidShell = markNamedPart(makeMesh('toilet_lid_shell', lidGeo, matSeat));
    lidShell.position.set(0, 0.006 * S, L.bowlZ - L.hingeZ);

    const lidCrownPts = makeOvalPts((L.bowlRx + 0.010 * S) * 0.78, (L.bowlRz + 0.010 * S) * 0.76, 20, 0);
    const lidCrown = makeMesh('toilet_lid_crown', makeBeveledExtrude(lidCrownPts, 0.010 * S, 0.005 * S, { axis: 'y', bevelSegments: 1 }), matSeat);
    lidCrown.position.set(0, 0.018 * S, L.bowlZ - L.hingeZ);

    const lidLip = makeMesh('toilet_lid_lip', makeRoundedBox(0.088 * S, 0.012 * S, 0.016 * S, 0.005 * S, 1, 2.5), matMetal);
    lidLip.position.set(0, 0.008 * S, L.bowlZ - L.hingeZ + L.bowlRz + 0.010 * S);
    lidOff.add(lidShell, lidCrown, lidLip);

    // 7. Structure Knob: Smart Bidet Control Arm, Faceplate Decal, Nozzle & Night-Light LED
    if (hasBidetPanel) {
        const bidetArm = makeMesh('toilet_bidet_arm', makeRoundedBox(0.11 * S, 0.026 * S, 0.072 * S, 0.008 * S, 2, 2.4), matSeat);
        bidetArm.position.set(-L.bowlRx - 0.032 * S, L.rimY - 0.006 * S, -0.045 * S);

        const bidetPod = markNamedPart(makeMesh('toilet_bidet_pod', bakeConvexEdgeHighlight(makeRoundedBox(0.118 * S, 0.032 * S, 0.165 * S, 0.010 * S, 2, 2.45)), matPanel));
        bidetPod.position.set(-L.bowlRx - 0.088 * S, L.rimY - 0.002 * S, -0.010 * S);
        bidetPod.rotation.z = 0.14;
        bowlGroup.add(bidetArm, bidetPod);

        mountSurfaceDecal('toilet_bidet_decal', bidetPod, matBidetDecal, [0.092 * S, 0.112 * S], {
            face: '+y', surfaceOffset: 0.0045 * S, parent: bidetPod
        });

        for (let i = 0; i < 3; i++) {
            const btn = makeMesh(`toilet_bidet_btn_${i + 1}`, makeRoundedBox(0.018 * S, 0.008 * S, 0.018 * S, 0.003 * S, 1, 2.5), matMetal);
            btn.position.set((-0.028 + i * 0.028) * S, 0.018 * S, 0.056 * S);
            bidetPod.add(btn);
        }

        const bidetLed = makeMesh('toilet_bidet_led', makeRoundedBox(0.068 * S, 0.008 * S, 0.010 * S, 0.003 * S, 1, 2.5), matGlow, false);
        bidetLed.position.set(0, 0.017 * S, -0.066 * S);
        bidetPod.add(bidetLed);

        const nozzle = makeMesh('toilet_bidet_nozzle', makeRoundedBox(0.036 * S, 0.020 * S, 0.058 * S, 0.006 * S, 1, 2.5), matMetal);
        nozzle.position.set(0, L.rimY - 0.042 * S, L.bowlZ - L.bowlRz * 0.56);
        nozzle.rotation.x = 0.24;

        const nightLed = makeMesh('toilet_night_led', makeRoundedBox(0.044 * S, 0.012 * S, 0.014 * S, 0.004 * S, 1, 2.5), matGlow, false);
        nightLed.position.set(0, L.rimY - 0.034 * S, L.bowlZ - L.bowlRz * 0.52);
        bowlGroup.add(nozzle, nightLed);
    }

    // 8. Standard Sockets & Analytical Colliders
    addSocket('seat_point', animGroup, [0, L.seatTopY, L.bowlZ], [0, 0, 0], { accepts: ['character_rider', 'prop_small'] });
    addSocket('top_stack', animGroup, [0, L.tankTopY, L.tankZ], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('interior_socket', animGroup, [0, L.waterY + 0.02 * S, L.bowlZ], [0, 0, 0], { accepts: ['pickup', 'prop_small', 'vfx_status'] });

    addAutoCollider(bowlGroup, { name: 'col_toilet_bowl', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(tankGroup, { name: 'col_toilet_tank', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}