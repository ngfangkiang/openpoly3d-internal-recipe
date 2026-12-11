// Asset: kitchen_faucet_sink | Pack: interior | OpenPoly3D V1.0 Recipe
// Ergonomic kitchen sink cabinet with recessed basin, gooseneck faucet, P-trap plumbing, hinged shaker doors & dish rack.

export const meta = {
    id: 'kitchen_faucet_sink',
    name: 'Kitchen Faucet Sink',
    pack: 'interior',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.82, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['kitchen_sink', 'openable_cabinet', 'water_faucet', 'surface_placement'],
    sceneTags: ['kitchen', 'sink', 'faucet', 'cabinet', 'interior', 'furniture', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'sage_oak', options: ['sage_oak', 'cream_brass', 'slate_chrome'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        widthSpan: { type: 'number', group: 'proportion', default: 1.20, min: 0.95, max: 1.45, step: 0.10 },
        hasDishRack: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Sage Oak Kitchen Sink', values: { colorway: 'sage_oak', accentColor: '', widthSpan: 1.20, hasDishRack: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Cream Vanity', values: { colorway: 'cream_brass', accentColor: '', widthSpan: 0.95, hasDishRack: false, openAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Wide Open Slate Sink', values: { colorway: 'slate_chrome', accentColor: '', widthSpan: 1.45, hasDishRack: true, openAmount: 0.75, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Evening Kitchen Glow', values: { colorway: 'sage_oak', accentColor: '#FF9E2C', widthSpan: 1.25, hasDishRack: true, openAmount: 0.35, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Minimal Counter Sink', values: { colorway: 'cream_brass', accentColor: '#00E5FF', widthSpan: 1.15, hasDishRack: false, openAmount: 0.2, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['kitchen_gas_stove', 'kitchen_fridge_unit', 'kitchen_island_prep', 'kitchen_wall_cupboard'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeGroup, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
        makeStrutBetween, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['sage_oak', 'cream_brass', 'slate_chrome'], 'sage_oak');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const widthSpan = clamp(options.widthSpan, 0.95, 1.45, 1.20);
    const hasDishRack = options.hasDishRack !== undefined ? Boolean(options.hasDishRack) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, widthSpan, hasDishRack, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        sage_oak: {
            cab: '#5E7C6B', counter: '#D8B88C', steel: '#BCC6D2', hardware: '#D4A24C',
            pipe: '#464E59', ceramic: '#F6F1E7', soap: '#3B8C5A', sponge: '#E8B84B', glow: '#FF9E2C'
        },
        cream_brass: {
            cab: '#EDE3D2', counter: '#9B7047', steel: '#C4CDD8', hardware: '#CFA049',
            pipe: '#4E5560', ceramic: '#FFF8EC', soap: '#2F6FD6', sponge: '#F0A848', glow: '#FFF0A8'
        },
        slate_chrome: {
            cab: '#3D4552', counter: '#D4D9DF', steel: '#C8D2DC', hardware: '#B6C2CE',
            pipe: '#2E333C', ceramic: '#EEF3F7', soap: '#C93B4B', sponge: '#4AB8A1', glow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.sage_oak;
    const glowHex = resolveHex(accentColor, pal.glow);

    const cabW = widthSpan * S;
    const cabH = 0.84 * S;
    const cabD = 0.62 * S;
    const toeKickH = 0.10 * S;
    const counterH = 0.048 * S;
    const bodyH = cabH - toeKickH - counterH;
    const counterW = cabW + 0.036 * S;
    const counterD = cabD + 0.036 * S;
    const basinW = Math.min(0.52 * S, cabW * 0.48);
    const basinD = 0.42 * S;
    const basinH = 0.21 * S;
    const basinX = hasDishRack ? -cabW * 0.13 : 0;
    const basinZ = 0.025 * S;

    const L = strictLayout({
        S, cabW, cabH, cabD, toeKickH, counterH, bodyH,
        counterW, counterD, basinW, basinD, basinH, basinX, basinZ,
        basinFloorY: cabH - basinH + 0.028 * S,
        faucetZ: basinZ - basinD * 0.5 - 0.056 * S,
        backsplashH: 0.11 * S, backsplashD: 0.026 * S,
        doorW: (cabW - 0.072 * S) * 0.5,
        doorH: bodyH - 0.052 * S,
        doorThick: 0.024 * S,
        rSpout: 0.014 * S, rPipe: 0.022 * S, rDrain: 0.044 * S,
        smooth: roleProfile.smoothness || 2.4
    });

    const matCab = makeMat('mat_sink_cabinet', 'primary_surface', {
        color: pal.cab, roughness: 0.68, metalness: 0.02, microKind: 'wood', weathering: 'subtle'
    });
    const matCounter = makeMat('mat_sink_counter', 'stone_mineral', {
        color: pal.counter, roughness: 0.42, metalness: 0.03, microKind: 'stone'
    });
    const matSteel = makeMat('mat_sink_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matHardware = makeMat('mat_sink_hardware', 'secondary_trim', {
        color: pal.hardware, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88
    });
    const matPipe = makeMat('mat_sink_pipe', 'metal_hardware', {
        color: pal.pipe, roughness: 0.52, metalness: 0.36, hdrMetalness: 0.68
    });
    const matCeramic = makeMat('mat_sink_ceramic', 'secondary_trim', {
        color: pal.ceramic, roughness: 0.16, metalness: 0.04, clearcoat: 0.55
    });
    const matSoap = makeMat('mat_sink_soap', 'cloth_accent', {
        color: pal.soap, roughness: 0.34, metalness: 0.04
    });
    const matSponge = makeMat('mat_sink_sponge', 'cloth_accent', {
        color: pal.sponge, roughness: 0.88, metalness: 0.0, microKind: 'cork'
    });
    const matGlow = makeMat('mat_sink_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.20,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.20,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.50, nightUseAccent: true
    });

    const drainDecalMat = makeCanvasDecal('decal_sink_drain', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5, cy = h * 0.5, r = w * 0.46;
        ctx.fillStyle = '#2B313A';
        ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = '#C8D2DC'; ctx.lineWidth = w * 0.07;
        ctx.beginPath(); ctx.arc(cx, cy, r * 0.86, 0, Math.PI * 2); ctx.stroke();
        ctx.fillStyle = '#9BA7B4';
        ctx.beginPath(); ctx.arc(cx, cy, r * 0.24, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#181C22';
        for (let i = 0; i < 8; i++) {
            const a = (i / 8) * Math.PI * 2;
            ctx.beginPath();
            ctx.arc(cx + Math.cos(a) * r * 0.56, cy + Math.sin(a) * r * 0.56, r * 0.11, 0, Math.PI * 2);
            ctx.fill();
        }
    }, { size: 256, clipCircle: true, roughness: 0.32, metalness: 0.45 });

    const tempDecalMat = makeCanvasDecal('decal_faucet_temp', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5, cy = h * 0.5, r = w * 0.44;
        ctx.fillStyle = '#E6ECF2';
        ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#D94343';
        ctx.beginPath(); ctx.arc(cx - r * 0.36, cy, r * 0.24, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#2F7CE0';
        ctx.beginPath(); ctx.arc(cx + r * 0.36, cy, r * 0.24, 0, Math.PI * 2); ctx.fill();
    }, { size: 128, clipCircle: true, roughness: 0.22, metalness: 0.15 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.sage_oak;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_sink_cabinet) matByName.mat_sink_cabinet.color.set(p.cab);
        if (matByName.mat_sink_counter) matByName.mat_sink_counter.color.set(p.counter);
        if (matByName.mat_sink_steel) matByName.mat_sink_steel.color.set(p.steel);
        if (matByName.mat_sink_hardware) matByName.mat_sink_hardware.color.set(p.hardware);
        if (matByName.mat_sink_ceramic) matByName.mat_sink_ceramic.color.set(p.ceramic);
        if (matByName.mat_sink_soap) matByName.mat_sink_soap.color.set(p.soap);
        if (matByName.mat_sink_sponge) matByName.mat_sink_sponge.color.set(p.sponge);
        if (matByName.mat_sink_glow) {
            matByName.mat_sink_glow.color.set(g);
            setDayEmissive(matByName.mat_sink_glow, g, 0.20);
            setNightEmissive(matByName.mat_sink_glow, g, 1.50);
        }
    });

    // 1. Recessed Toe-Kick Plinth & Cabinet Carcass (Hollow +Z Interior Cavity)
    const toeKick = markNamedPart(makeMesh(
        'sink_toe_kick',
        makeRoundedBox(L.cabW - 0.04 * S, L.toeKickH + 0.012 * S, L.cabD - 0.06 * S, 0.008 * S, 2, L.smooth),
        matPipe
    ));
    toeKick.position.set(0, L.toeKickH * 0.5, -0.022 * S);
    animGroup.add(toeKick);

    const carcass = markNamedPart(makeMesh(
        'sink_cabinet_carcass',
        makeRecessedPanel(L.cabW, L.bodyH, L.cabD, 0.042 * S, L.cabD - 0.055 * S, 0.010 * S, { upAxis: '+z' }),
        matCab
    ));
    carcass.position.set(0, L.toeKickH + L.bodyH * 0.5, 0);
    animGroup.add(carcass);

    for (const sgn of [-1, 1]) {
        const sidePanel = makeMesh(
            `sink_side_wainscot_${sgn > 0 ? 'l' : 'r'}`,
            makeRecessedPanel(0.016 * S, L.bodyH - 0.08 * S, L.cabD - 0.10 * S, 0.036 * S, 0.009 * S, 0.004 * S, { upAxis: sgn > 0 ? '+x' : '-x' }),
            matCab
        );
        sidePanel.position.set(sgn * (L.cabW * 0.5 + 0.006 * S), L.toeKickH + L.bodyH * 0.5, 0);
        animGroup.add(sidePanel);
    }

    // Rear Service Panel & Water Inlet Manifold (-Z Back Detail)
    const rearService = markNamedPart(makeMesh(
        'sink_rear_service_panel',
        makeRecessedPanel(L.cabW * 0.68, L.bodyH * 0.62, 0.024 * S, 0.032 * S, 0.014 * S, 0.006 * S),
        matPipe
    ));
    rearService.rotation.y = Math.PI;
    rearService.position.set(0, L.toeKickH + L.bodyH * 0.52, -L.cabD * 0.5 - 0.008 * S);
    animGroup.add(rearService);

    const stubGeo = makeLatheProfile([[0, 0], [0.022 * S, 0], [0.022 * S, 0.012 * S], [0.014 * S, 0.014 * S], [0.014 * S, 0.044 * S], [0, 0.044 * S]], 10);
    for (const [idx, ox] of [-0.09 * S, 0, 0.09 * S].entries()) {
        const stub = makeMesh(`sink_rear_pipe_stub_${idx}`, stubGeo, idx === 1 ? matPipe : matHardware);
        stub.rotation.x = -Math.PI * 0.5;
        stub.position.set(L.basinX + ox, L.toeKickH + L.bodyH * 0.42, -L.cabD * 0.5 - 0.004 * S);
        animGroup.add(stub);
    }
    stubGeo.dispose();

    // 2. Under-Sink Interior P-Trap Plumbing & Organizer Shelf
    const pTrapCurve = [
        [L.basinX, L.basinFloorY + 0.01 * S, L.basinZ],
        [L.basinX, L.basinFloorY - 0.16 * S, L.basinZ],
        [L.basinX, L.basinFloorY - 0.25 * S, L.basinZ - 0.04 * S],
        [L.basinX, L.basinFloorY - 0.25 * S, L.basinZ - 0.12 * S],
        [L.basinX, L.basinFloorY - 0.15 * S, L.basinZ - 0.14 * S],
        [L.basinX, L.basinFloorY - 0.15 * S, -L.cabD * 0.5 + 0.04 * S]
    ];
    const pTrap = markNamedPart(makeMesh('sink_ptrap_pipe', makeTaperedTube(pTrapCurve, L.rPipe, 18, 10), matPipe));
    animGroup.add(pTrap);

    for (const sgn of [-1, 1]) {
        const vx = L.basinX + sgn * 0.085 * S;
        makeStrutBetween(
            `sink_supply_line_${sgn > 0 ? 'l' : 'r'}`,
            [vx, L.toeKickH + 0.26 * S, -L.cabD * 0.5 + 0.045 * S],
            [vx * 0.6 + L.basinX * 0.4, L.cabH - L.counterH - 0.01 * S, L.faucetZ],
            0.008 * S, matSteel, { parent: animGroup, embed: 0.015 * S }
        );
    }

    const innerShelf = makeMesh(
        'sink_inner_organizer_tray',
        makeRoundedBox(L.cabW * 0.34, 0.024 * S, L.cabD * 0.54, 0.006 * S, 1, 2.5),
        matCounter
    );
    innerShelf.position.set(L.cabW * 0.26, L.toeKickH + 0.052 * S, 0.02 * S);
    const detGeo = makeLatheProfile([
        [0, 0], [0.042 * S, 0], [0.048 * S, 0.03 * S], [0.046 * S, 0.14 * S],
        [0.024 * S, 0.175 * S], [0.020 * S, 0.205 * S], [0, 0.205 * S]
    ], 10);
    const detBottle = makeMesh('sink_detergent_bottle', detGeo, matSoap);
    detBottle.position.set(L.cabW * 0.24, L.toeKickH + 0.062 * S, 0.04 * S);
    animGroup.add(innerShelf, detBottle);
    detGeo.dispose();

    // 3. Articulated Twin Shaker Cabinet Doors (Hinged Outward +Z)
    const doorMaxRad = 1.65;
    const doorOpenRad = openAmount * doorMaxRad;
    const doorCenterY = L.toeKickH + L.bodyH * 0.5;
    const doorHingeZ = L.cabD * 0.5 + 0.006 * S;

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const hingeX = sgn * (L.cabW * 0.5 - 0.030 * S);
        const doorPivot = markNamedPart(mountPivotAtLocal(`door_${tag}_pivot`, animGroup, [hingeX, doorCenterY, doorHingeZ], {
            role: `cabinet_door_${tag}`,
            kind: 'rigid_pivot',
            axes: ['y'],
            limitsDeg: { y: sgn > 0 ? [0, 100] : [-100, 0] },
            defaultOpenRatio: openAmount
        }));
        const doorOff = makeOffsetGroup(doorPivot, `door_${tag}_open_offset`, { rot: [0, sgn * doorOpenRad, 0] });

        const panel = markNamedPart(makeMesh(
            `sink_door_panel_${tag}`,
            bakeConvexEdgeHighlight(makeRecessedPanel(L.doorW, L.doorH, L.doorThick, 0.046 * S, 0.011 * S, 0.006 * S, { upAxis: '+z' })),
            matCab
        ));
        panel.position.set(-sgn * (L.doorW * 0.5), 0, L.doorThick * 0.5);

        const pullBar = makeMesh(
            `sink_door_handle_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, 0.13 * S, 0.016 * S, 0.005 * S, 1, 2.5)),
            matHardware
        );
        const pullX = -sgn * (L.doorW - 0.046 * S);
        const pullY = L.doorH * 0.24;
        pullBar.position.set(pullX, pullY, L.doorThick + 0.022 * S);

        for (const hy of [-0.048 * S, 0.048 * S]) {
            makeStrutBetween(
                `sink_door_standoff_${tag}_${hy > 0 ? 't' : 'b'}`,
                [pullX, pullY + hy, L.doorThick - 0.004 * S],
                [pullX, pullY + hy, L.doorThick + 0.020 * S],
                0.005 * S, matHardware, { parent: doorOff, embed: 0.004 * S }
            );
        }

        const knuckleGeo = makeLatheProfile([[0, 0], [0.009 * S, 0], [0.009 * S, 0.036 * S], [0, 0.036 * S]], 8);
        for (const ky of [-L.doorH * 0.34, L.doorH * 0.34]) {
            const kn = makeMesh(`sink_door_hinge_${tag}_${ky > 0 ? 't' : 'b'}`, knuckleGeo, matHardware);
            kn.position.set(0, ky - 0.018 * S, 0.004 * S);
            doorOff.add(kn);
        }
        knuckleGeo.dispose();
        doorOff.add(panel, pullBar);
    }

    // 4. Countertop Framing Slabs (Zero Cutout Clipping) & Recessed Sink Basin
    const counterY = L.cabH - L.counterH * 0.5;
    const cutLeftX = L.basinX - L.basinW * 0.5 + 0.012 * S;
    const cutRightX = L.basinX + L.basinW * 0.5 - 0.012 * S;
    const cutFrontZ = L.basinZ + L.basinD * 0.5 - 0.012 * S;
    const cutRearZ = L.basinZ - L.basinD * 0.5 + 0.012 * S;

    const leftDeckW = cutLeftX - (-L.counterW * 0.5);
    const rightDeckW = (L.counterW * 0.5) - cutRightX;
    const midSpanW = cutRightX - cutLeftX;
    const rearDeckD = cutRearZ - (-L.counterD * 0.5);
    const frontDeckD = (L.counterD * 0.5) - cutFrontZ;

    const deckL = markNamedPart(makeMesh('sink_counter_left', makeRoundedBox(leftDeckW, L.counterH, L.counterD, 0.010 * S, 2, L.smooth), matCounter));
    deckL.position.set(-L.counterW * 0.5 + leftDeckW * 0.5, counterY, 0);
    const deckR = markNamedPart(makeMesh('sink_counter_right', makeRoundedBox(rightDeckW, L.counterH, L.counterD, 0.010 * S, 2, L.smooth), matCounter));
    deckR.position.set(L.counterW * 0.5 - rightDeckW * 0.5, counterY, 0);
    const deckRear = makeMesh('sink_counter_rear', makeRoundedBox(midSpanW + 0.004 * S, L.counterH - 0.004 * S, rearDeckD, 0.008 * S, 2, L.smooth), matCounter);
    deckRear.position.set((cutLeftX + cutRightX) * 0.5, counterY, -L.counterD * 0.5 + rearDeckD * 0.5);
    const deckFront = makeMesh('sink_counter_front', makeRoundedBox(midSpanW + 0.004 * S, L.counterH - 0.004 * S, frontDeckD, 0.008 * S, 2, L.smooth), matCounter);
    deckFront.position.set((cutLeftX + cutRightX) * 0.5, counterY, L.counterD * 0.5 - frontDeckD * 0.5);
    animGroup.add(deckL, deckR, deckRear, deckFront);

    const backsplash = markNamedPart(makeMesh(
        'sink_backsplash_curb',
        makeRoundedBox(L.counterW - 0.012 * S, L.backsplashH, L.backsplashD, 0.008 * S, 2, L.smooth),
        matCounter
    ));
    backsplash.position.set(0, L.cabH + L.backsplashH * 0.5 - 0.006 * S, -L.counterD * 0.5 + L.backsplashD * 0.5 + 0.006 * S);
    animGroup.add(backsplash);

    // Localized Under-Lip LED Accent Strip (Night Accent <= 10%)
    const ledStrip = makeMesh('sink_underlip_led', makeRoundedBox(L.cabW * 0.72, 0.008 * S, 0.010 * S, 0.003 * S, 1, 2.4), matGlow, false);
    ledStrip.position.set(0, L.cabH - L.counterH - 0.004 * S, L.cabD * 0.5 + 0.004 * S);
    animGroup.add(ledStrip);

    // Recessed Drop-In Stainless Sink Basin
    const basin = markNamedPart(makeMesh(
        'sink_basin_bowl',
        bakeConvexEdgeHighlight(makeRecessedPanel(L.basinW, L.basinH, L.basinD, 0.032 * S, L.basinH - 0.026 * S, 0.009 * S, { upAxis: '+y' })),
        matSteel
    ));
    basin.position.set(L.basinX, L.cabH + 0.010 * S - L.basinH * 0.5, L.basinZ);
    animGroup.add(basin);

    const drainGeo = makeLatheProfile([[0, 0], [L.rDrain, 0], [L.rDrain, 0.008 * S], [L.rDrain * 0.85, 0.011 * S], [0, 0.011 * S]], 14);
    const drainCollar = makeMesh('sink_drain_strainer', drainGeo, matHardware);
    drainCollar.position.set(L.basinX, L.basinFloorY - 0.002 * S, L.basinZ);
    animGroup.add(drainCollar);
    mountSurfaceDecal('sink_drain_grate_decal', drainCollar, drainDecalMat, [L.rDrain * 1.55, L.rDrain * 1.55], {
        face: '+y', shape: 'circle', surfaceOffset: 0.003 * S
    });
    drainGeo.dispose();

    // 5. Gooseneck Kitchen Faucet (Swivel Spout Pivot + Mixer Lever Pivot)
    const escutcheon = makeMesh('faucet_escutcheon', makeRoundedBox(0.16 * S, 0.014 * S, 0.062 * S, 0.006 * S, 2, 2.5), matSteel);
    escutcheon.position.set(L.basinX, L.cabH + 0.005 * S, L.faucetZ);
    animGroup.add(escutcheon);

    const basePedGeo = makeLatheProfile([
        [0, 0], [0.030 * S, 0], [0.028 * S, 0.018 * S], [0.022 * S, 0.032 * S],
        [0.022 * S, 0.115 * S], [0.018 * S, 0.125 * S], [0, 0.125 * S]
    ], 14);
    const faucetBase = markNamedPart(makeMesh('faucet_pedestal_base', basePedGeo, matSteel));
    faucetBase.position.set(L.basinX, L.cabH + 0.006 * S, L.faucetZ);
    animGroup.add(faucetBase);
    basePedGeo.dispose();

    const faucetSpoutPivot = markNamedPart(mountPivotAtLocal('faucet_spout_pivot', animGroup, [L.basinX, L.cabH + 0.122 * S, L.faucetZ], {
        role: 'faucet_swivel', kind: 'rigid_pivot', axes: ['y'], limitsDeg: { y: [-65, 65] }
    }));
    const spoutPts = [
        [0, -0.012 * S, 0],
        [0, 0.11 * S, 0],
        [0, 0.21 * S, 0.045 * S],
        [0, 0.245 * S, 0.125 * S],
        [0, 0.205 * S, 0.205 * S],
        [0, 0.135 * S, 0.228 * S]
    ];
    const spoutMesh = markNamedPart(makeMesh('faucet_gooseneck_spout', makeTaperedTube(spoutPts, L.rSpout, 20, 12), matSteel));
    const nozzleGeo = makeLatheProfile([
        [0, 0], [0.019 * S, 0], [0.022 * S, 0.012 * S], [0.018 * S, 0.042 * S], [0.014 * S, 0.052 * S], [0, 0.052 * S]
    ], 12);
    const nozzle = makeMesh('faucet_aerator_nozzle', nozzleGeo, matHardware);
    nozzle.position.set(0, 0.092 * S, 0.228 * S);
    const tempRing = makeMesh('faucet_temp_ring', makeLatheProfile([[0.0185 * S, 0], [0.0225 * S, 0], [0.0225 * S, 0.008 * S], [0.0185 * S, 0.008 * S]], 12), matGlow, false);
    tempRing.position.set(0, 0.106 * S, 0.228 * S);
    faucetSpoutPivot.add(spoutMesh, nozzle, tempRing);
    nozzleGeo.dispose();

    const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [L.basinX + 0.024 * S, L.cabH + 0.072 * S, L.faucetZ], {
        role: 'faucet_mixer_lever', kind: 'rigid_pivot', axes: ['x', 'z'],
        limitsDeg: { x: [-25, 25], z: [-32, 0] }, defaultOpenRatio: openAmount * 0.4
    }));
    const leverOff = makeOffsetGroup(leverPivot, 'lever_open_offset', { rot: [0, 0, -openAmount * 0.38] });
    const leverHubGeo = makeLatheProfile([[0, 0], [0.018 * S, 0], [0.016 * S, 0.026 * S], [0, 0.026 * S]], 10);
    const leverHub = makeMesh('faucet_lever_hub', leverHubGeo, matHardware);
    leverHub.rotation.z = -Math.PI * 0.5;
    const leverStem = makeMesh('faucet_lever_handle', makeRoundedBox(0.014 * S, 0.088 * S, 0.018 * S, 0.005 * S, 1, 2.5), matHardware);
    leverStem.position.set(0.026 * S, 0.036 * S, 0);
    leverOff.add(leverHub, leverStem);
    mountSurfaceDecal('faucet_temp_badge', leverHub, tempDecalMat, [0.024 * S, 0.024 * S], {
        face: '+x', shape: 'circle', surfaceOffset: 0.002 * S, parent: leverOff
    });
    leverHubGeo.dispose();

    // 6. Countertop Soap Dispenser & Sponge Caddy
    const soapX = L.basinX - L.basinW * 0.42;
    const soapZ = L.faucetZ + 0.012 * S;
    const soapBodyGeo = makeLatheProfile([
        [0, 0], [0.034 * S, 0], [0.038 * S, 0.022 * S], [0.036 * S, 0.11 * S],
        [0.018 * S, 0.132 * S], [0.016 * S, 0.152 * S], [0, 0.152 * S]
    ], 12);
    const soapBottle = markNamedPart(makeMesh('sink_soap_dispenser', soapBodyGeo, matSoap));
    soapBottle.position.set(soapX, L.cabH - 0.004 * S, soapZ);
    const soapPump = makeMesh('sink_soap_pump', makeRoundedBox(0.014 * S, 0.014 * S, 0.048 * S, 0.005 * S, 1, 2.5), matHardware);
    soapPump.position.set(soapX, L.cabH + 0.162 * S, soapZ + 0.014 * S);
    makeStrutBetween('sink_soap_neck', [soapX, L.cabH + 0.145 * S, soapZ], [soapX, L.cabH + 0.164 * S, soapZ], 0.006 * S, matHardware, { parent: animGroup });
    animGroup.add(soapBottle, soapPump);
    soapBodyGeo.dispose();

    const caddyX = L.basinX + L.basinW * 0.40;
    const caddyZ = L.faucetZ + 0.015 * S;
    const caddyTray = makeMesh('sink_sponge_caddy', makeRecessedPanel(0.13 * S, 0.024 * S, 0.088 * S, 0.010 * S, 0.016 * S, 0.004 * S, { upAxis: '+y' }), matCeramic);
    caddyTray.position.set(caddyX, L.cabH + 0.008 * S, caddyZ);
    const sponge = makeMesh('sink_dish_sponge', makeRoundedBox(0.092 * S, 0.030 * S, 0.056 * S, 0.008 * S, 2, 2.2), matSponge);
    sponge.position.set(caddyX - 0.004 * S, L.cabH + 0.022 * S, caddyZ);
    sponge.rotation.y = 0.08;
    animGroup.add(caddyTray, sponge);

    // 7. Optional Countertop Dish-Drying Rack + Ceramic Plates & Mug (Structure Toggle)
    if (hasDishRack) {
        const rackGroup = makeGroup('dish_rack_group');
        const rackX = cutRightX + rightDeckW * 0.5;
        const rackZ = 0.01 * S;
        const rackW = Math.min(0.34 * S, rightDeckW - 0.05 * S);
        const rackD = 0.40 * S;
        rackGroup.position.set(rackX, L.cabH - 0.004 * S, rackZ);
        animGroup.add(rackGroup);

        const dripTray = markNamedPart(makeMesh(
            'dish_rack_drip_tray',
            makeRecessedPanel(rackW, 0.022 * S, rackD, 0.014 * S, 0.012 * S, 0.005 * S, { upAxis: '+y' }),
            matPipe
        ));
        dripTray.position.set(0, 0.011 * S, 0);
        rackGroup.add(dripTray);

        const railH = 0.115 * S;
        for (const sx of [-1, 1]) {
            makeStrutBetween(`dish_rack_rail_${sx > 0 ? 'l' : 'r'}`, [sx * (rackW * 0.42), railH, -rackD * 0.42], [sx * (rackW * 0.42), railH, rackD * 0.42], 0.006 * S, matSteel, { parent: rackGroup });
            for (const sz of [-1, 1]) {
                makeStrutBetween(`dish_rack_post_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, [sx * (rackW * 0.42), 0.014 * S, sz * (rackD * 0.42)], [sx * (rackW * 0.42), railH, sz * (rackD * 0.42)], 0.006 * S, matSteel, { parent: rackGroup });
            }
        }
        for (const sz of [-1, 1]) {
            makeStrutBetween(`dish_rack_end_${sz > 0 ? 'f' : 'b'}`, [-rackW * 0.42, railH, sz * (rackD * 0.42)], [rackW * 0.42, railH, sz * (rackD * 0.42)], 0.006 * S, matSteel, { parent: rackGroup });
        }

        const plateGeo = makeLatheProfile([
            [0, 0], [0.068 * S, 0], [0.105 * S, 0.016 * S], [0.102 * S, 0.022 * S], [0.064 * S, 0.008 * S], [0, 0.008 * S]
        ], 14);
        for (let i = 0; i < 3; i++) {
            const plate = makeMesh(`dish_rack_plate_${i}`, plateGeo, matCeramic);
            plate.rotation.set(Math.PI * 0.5 - 0.18, 0, 0);
            plate.position.set(0, 0.118 * S, -rackD * 0.24 + i * 0.062 * S);
            rackGroup.add(plate);
        }
        plateGeo.dispose();

        const mugGeo = makeLatheProfile([
            [0, 0], [0.036 * S, 0], [0.038 * S, 0.088 * S], [0.032 * S, 0.088 * S], [0.030 * S, 0.012 * S], [0, 0.012 * S]
        ], 12);
        const mug = makeMesh('dish_rack_mug', mugGeo, matCeramic);
        mug.position.set(0, 0.016 * S, rackD * 0.26);
        const mugHandle = makeMesh('dish_rack_mug_handle', makeTaperedTube([
            [0.034 * S, 0.072 * S, 0], [0.058 * S, 0.066 * S, 0],
            [0.058 * S, 0.028 * S, 0], [0.034 * S, 0.022 * S, 0]
        ], 0.006 * S, 10, 6), matCeramic);
        mugHandle.position.set(0, 0.016 * S, rackD * 0.26);
        rackGroup.add(mug, mugHandle);
        mugGeo.dispose();
    }

    // 8. Standard Sockets & Colliders
    addSocket('tabletop_center', animGroup, [0, L.cabH, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('interior_socket', animGroup, [L.cabW * 0.24, L.toeKickH + 0.065 * S, 0.02 * S], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addSocket('slot_1', animGroup, [L.basinX, L.basinFloorY + 0.012 * S, L.basinZ], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider([carcass, deckL, deckR, backsplash], { name: 'col_sink_cabinet', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider([faucetBase, spoutMesh], { name: 'col_sink_faucet', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}