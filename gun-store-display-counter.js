// Asset: gun_store_display_counter | Pack: retail_shop | OpenPoly3D V1.0 Recipe
export const meta = {
    id: 'gun_store_display_counter',
    name: 'Gun Store Display Counter',
    pack: 'retail_shop',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.05, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['display_showcase', 'openable_doors', 'sliding_tray', 'surface_placement'],
    sceneTags: ['counter', 'display_case', 'retail', 'shop', 'armory', 'showcase', 'furniture', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'walnut_gunmetal', options: ['walnut_gunmetal', 'tactical_slate', 'oak_brass'] },
        widthSpan: { type: 'number', group: 'proportion', default: 1.60, min: 1.20, max: 2.00, step: 0.20 },
        shelfTiers: { type: 'number', group: 'structure', default: 2, min: 1, max: 2, step: 1 },
        hasPosTerminal: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Walnut Armory Counter', values: { colorway: 'walnut_gunmetal', widthSpan: 1.60, shelfTiers: 2, hasPosTerminal: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Single-Tier', values: { colorway: 'oak_brass', widthSpan: 1.20, shelfTiers: 1, hasPosTerminal: false, openAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Wide Open Tactical', values: { colorway: 'tactical_slate', widthSpan: 2.00, shelfTiers: 2, hasPosTerminal: true, openAmount: 0.8, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'After-Hours Showcase', values: { colorway: 'walnut_gunmetal', widthSpan: 1.80, shelfTiers: 2, hasPosTerminal: true, openAmount: 0.4, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Oak Outfitter Desk', values: { colorway: 'oak_brass', widthSpan: 1.40, shelfTiers: 1, hasPosTerminal: true, openAmount: 0.2, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['tactical_gun_rack', 'shop_cash_register', 'armory_ammo_crate', 'retail_security_gate'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeCanvasDecal, mountSurfaceDecal, mountOnBounds,
        mountPivotAtLocal, makeOffsetGroup, makeRoundedBox, makeRecessedPanel,
        makeLatheProfile, makeStrutBetween, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['walnut_gunmetal', 'tactical_slate', 'oak_brass'], 'walnut_gunmetal');
    const widthSpan = clamp(options.widthSpan, 1.20, 2.00, 1.60);
    const shelfTiers = clampInt(options.shelfTiers, 1, 2, 2);
    const hasPosTerminal = options.hasPosTerminal !== undefined ? Boolean(options.hasPosTerminal) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, widthSpan, shelfTiers, hasPosTerminal, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        walnut_gunmetal: { wood: '#6E4726', frame: '#363D47', brass: '#D4A24C', velvet: '#7A232D', rubber: '#262A30', glow: '#FFE2A8', uiBg: '#1D2530', uiAccent: '#FF9E2C' },
        tactical_slate: { wood: '#3E4550', frame: '#232830', brass: '#B8C4D0', velvet: '#2B4236', rubber: '#1C1F24', glow: '#A8F0FF', uiBg: '#141B24', uiAccent: '#00E5FF' },
        oak_brass: { wood: '#9C6B3F', frame: '#444B54', brass: '#D9AA4E', velvet: '#243A5E', rubber: '#2C2824', glow: '#FFF0B8', uiBg: '#231D16', uiAccent: '#E8B85A' }
    };
    const pal = PALETTES[colorway] || PALETTES.walnut_gunmetal;

    const L = strictLayout({
        S,
        counterW: widthSpan * S,
        counterH: 0.96 * S,
        counterD: 0.64 * S,
        plinthH: 0.09 * S,
        lowerH: 0.43 * S,
        lowerTopY: 0.52 * S,
        vitrineH: 0.40 * S,
        topCapH: 0.04 * S,
        wallThick: 0.042 * S,
        postW: 0.044 * S,
        glassThick: 0.010 * S,
        trayH: 0.048 * S,
        trayStroke: 0.24 * S,
        doorGap: 0.012 * S,
        shelfTiers,
        hasPosTerminal
    });

    const smooth = roleProfile.smoothness || 2.45;
    const matWood = makeMat('mat_counter_wood', 'wood_natural', { color: pal.wood, roughness: 0.72, metalness: 0.02 });
    const matFrame = makeMat('mat_counter_frame', 'metal_hardware', { color: pal.frame, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.90 });
    const matBrass = makeMat('mat_counter_brass', 'metal_hardware', { color: pal.brass, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92 });
    const matVelvet = makeMat('mat_display_velvet', 'cloth_accent', { color: pal.velvet, roughness: 0.88, metalness: 0.0, microKind: 'cloth_fold' });
    const matRubber = makeMat('mat_rubber_pad', 'secondary_trim', { color: pal.rubber, roughness: 0.86, metalness: 0.02, microKind: 'rubber' });
    const matGlass = makeMat('mat_vitrine_glass', 'glass_clear', {
        color: '#B8E4F9', roughness: 0.08, metalness: 0.12,
        transparent: true, opacity: 0.26, depthWrite: false, side: THREE.FrontSide
    });
    const matLed = makeMat('mat_led_strip', 'emissive_core', {
        color: pal.glow, roughness: 0.14, metalness: 0.05,
        emissive: pal.glow, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: pal.glow, dayEmissiveIntensity: 0.28,
        nightEmissive: pal.glow, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const plaqueDecalMat = makeCanvasDecal('mat_plaque_decal', (ctx, w, h) => {
        ctx.fillStyle = '#231C15';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 10;
        ctx.strokeRect(12, 12, w - 24, h - 24);
        ctx.strokeStyle = '#8C6A2E';
        ctx.lineWidth = 3;
        ctx.strokeRect(24, 24, w - 48, h - 48);
        ctx.fillStyle = '#F3D28B';
        ctx.font = 'bold 42px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('ARMORY & OUTFITTERS', w * 0.5, h * 0.38, w - 76);
        ctx.fillStyle = '#C8B088';
        ctx.font = '600 22px sans-serif';
        ctx.fillText('LICENSED SHOWCASE · ASK CLERK', w * 0.5, h * 0.68, w - 80);
    }, { width: 512, height: 192, roughness: 0.34, metalness: 0.42, transparent: false });

    const posScreenMat = makeCanvasDecal('mat_pos_screen', (ctx, w, h) => {
        ctx.fillStyle = pal.uiBg;
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = pal.uiAccent;
        ctx.fillRect(0, 0, w, 38);
        ctx.fillStyle = '#11161D';
        ctx.font = 'bold 20px monospace';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText('ARMORY POS v2.4', 14, 19, w - 28);
        ctx.fillStyle = '#DCE8F5';
        ctx.font = '18px monospace';
        ctx.fillText('ITEM #04  OPTIC', 14, 72, w - 28);
        ctx.fillText('ITEM #11  CASE', 14, 104, w - 28);
        ctx.fillStyle = '#56D68B';
        ctx.font = 'bold 24px monospace';
        ctx.fillText('TOTAL: $485.00', 14, 152, w - 28);
    }, {
        width: 256, height: 192, roughness: 0.16, metalness: 0.08, transparent: false,
        dayEmissive: pal.uiAccent, dayEmissiveIntensity: 0.20,
        nightEmissive: pal.uiAccent, nightEmissiveIntensity: 1.15, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.walnut_gunmetal;
        if (matByName.mat_counter_wood) matByName.mat_counter_wood.color.set(p.wood);
        if (matByName.mat_counter_frame) matByName.mat_counter_frame.color.set(p.frame);
        if (matByName.mat_counter_brass) matByName.mat_counter_brass.color.set(p.brass);
        if (matByName.mat_display_velvet) matByName.mat_display_velvet.color.set(p.velvet);
        if (matByName.mat_rubber_pad) matByName.mat_rubber_pad.color.set(p.rubber);
        if (matByName.mat_led_strip) {
            matByName.mat_led_strip.color.set(p.glow);
            setDayEmissive(matByName.mat_led_strip, p.glow, 0.28);
            setNightEmissive(matByName.mat_led_strip, p.glow, 1.55);
        }
        if (matByName.mat_pos_screen) {
            setDayEmissive(matByName.mat_pos_screen, p.uiAccent, 0.20);
            setNightEmissive(matByName.mat_pos_screen, p.uiAccent, 1.15);
        }
    });

    // 1. Base Plinth & Leveling Feet
    const plinth = markNamedPart(makeMesh('counter_plinth_base', makeRoundedBox(L.counterW - 0.05 * S, L.plinthH, L.counterD - 0.05 * S, 0.012 * S, 2, smooth), matFrame));
    plinth.position.set(0, L.plinthH * 0.5 + 0.012 * S, -0.01 * S);
    animGroup.add(plinth);

    const footGeo = makeLatheProfile([[0, 0], [0.028 * S, 0], [0.026 * S, 0.020 * S], [0.018 * S, 0.032 * S], [0, 0.032 * S]], 10);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const foot = makeMesh(`counter_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
            foot.position.set(sx * (L.counterW * 0.5 - 0.09 * S), 0, sz * (L.counterD * 0.5 - 0.09 * S));
            animGroup.add(foot);
        }
    }
    footGeo.dispose();

    // 2. Lower Armored Cabinet (True Hollow Interior for Rear Service Doors)
    const lowerMidY = L.plinthH + L.lowerH * 0.5;
    const frontPanel = markNamedPart(makeMesh(
        'counter_front_wainscot',
        makeRecessedPanel(L.counterW, L.lowerH, L.wallThick, 0.055 * S, 0.020 * S, 0.008 * S, { face: '+z' }),
        matWood
    ));
    frontPanel.position.set(0, lowerMidY, L.counterD * 0.5 - L.wallThick * 0.5);
    animGroup.add(frontPanel);

    const lowerFloor = makeMesh('counter_lower_floor', makeRoundedBox(L.counterW - 0.02 * S, 0.032 * S, L.counterD - 0.02 * S, 0.008 * S, 1, smooth), matWood);
    lowerFloor.position.set(0, L.plinthH + 0.016 * S, 0);
    const lowerShelf = makeMesh('counter_inner_storage_shelf', makeRoundedBox(L.counterW - L.wallThick * 2 - 0.016 * S, 0.024 * S, L.counterD - 0.12 * S, 0.006 * S, 1, smooth), matWood);
    lowerShelf.position.set(0, L.plinthH + L.lowerH * 0.48, 0.02 * S);
    const midDeck = markNamedPart(makeMesh('counter_mid_deck', makeRoundedBox(L.counterW + 0.014 * S, 0.044 * S, L.counterD + 0.014 * S, 0.012 * S, 2, smooth), matWood));
    midDeck.position.set(0, L.lowerTopY - 0.022 * S, 0);
    animGroup.add(lowerFloor, lowerShelf, midDeck);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const sidePanel = markNamedPart(makeMesh(
            `counter_side_panel_${tag}`,
            makeRecessedPanel(L.wallThick, L.lowerH, L.counterD - L.wallThick * 1.4, 0.045 * S, 0.016 * S, 0.006 * S, { face: sgn > 0 ? '+x' : '-x' }),
            matWood
        ));
        sidePanel.position.set(sgn * (L.counterW * 0.5 - L.wallThick * 0.5), lowerMidY, -L.wallThick * 0.25);
        animGroup.add(sidePanel);

        const cornerGuard = makeMesh(`counter_corner_guard_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, L.lowerH + 0.008 * S, 0.056 * S, 0.012 * S, 2, smooth)), matFrame);
        cornerGuard.position.set(sgn * (L.counterW * 0.5 - 0.016 * S), lowerMidY, L.counterD * 0.5 - 0.016 * S);
        animGroup.add(cornerGuard);

        for (const ry of [L.plinthH + 0.08 * S, L.lowerTopY - 0.08 * S]) {
            const rivet = makeMesh(`counter_rivet_${tag}_${ry > lowerMidY ? 't' : 'b'}`, new THREE.SphereGeometry(0.011 * S, 8, 6), matBrass);
            rivet.position.set(sgn * (L.counterW * 0.5 - 0.012 * S), ry, L.counterD * 0.5 + 0.012 * S);
            animGroup.add(rivet);
        }
    }

    // Front Brass Storefront Plaque (Mounted strictly proud of front wainscoting)
    const plaqueW = Math.min(L.counterW * 0.44, 0.64 * S);
    const plaqueH = 0.22 * S;
    const plaqueFrame = markNamedPart(makeMesh('counter_front_plaque', bakeConvexEdgeHighlight(makeRoundedBox(plaqueW, plaqueH, 0.022 * S, 0.008 * S, 2, smooth)), matBrass));
    mountOnBounds(plaqueFrame, frontPanel, '+z', 0.002 * S, [0, 0.01 * S, 0], animGroup);
    mountSurfaceDecal('counter_plaque_face', plaqueFrame, plaqueDecalMat, [plaqueW * 0.88, plaqueH * 0.82], { face: '+z', surfaceOffset: 0.0045 });

    // 3. Rear (-Z) Outward-Swinging Twin Service Doors
    const doorAvailW = L.counterW - L.wallThick * 2 - L.doorGap * 3;
    const doorW = doorAvailW * 0.5;
    const doorH = L.lowerH - 0.06 * S;
    const doorThick = 0.028 * S;
    const doorHingeX = L.counterW * 0.5 - L.wallThick - L.doorGap * 0.5;
    const doorHingeZ = -L.counterD * 0.5 + 0.018 * S;
    const doorOpenRad = openAmount * 1.38;

    for (const sgn of [1, -1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const isLeft = sgn > 0;
        const doorPivot = markNamedPart(mountPivotAtLocal(`door_${tag}_pivot`, animGroup, [sgn * doorHingeX, lowerMidY, doorHingeZ], {
            role: 'rear_service_door', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
            limitsDeg: isLeft ? { y: [-105, 0] } : { y: [0, 105] }, defaultOpenRatio: openAmount
        }));
        const doorOff = makeOffsetGroup(doorPivot, `door_${tag}_offset`, { rot: [0, isLeft ? -doorOpenRad : doorOpenRad, 0] });

        const leaf = markNamedPart(makeMesh(`rear_door_leaf_${tag}`, makeRecessedPanel(doorW, doorH, doorThick, 0.034 * S, 0.012 * S, 0.006 * S, { face: '-z' }), matWood));
        leaf.position.set(-sgn * (doorW * 0.5), 0, 0);
        const handle = makeMesh(`rear_door_handle_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.11 * S, 0.026 * S, 0.006 * S, 1, smooth)), matBrass);
        handle.position.set(-sgn * (doorW - 0.055 * S), 0.02 * S, -doorThick * 0.5 - 0.010 * S);
        const lockPlate = makeMesh(`rear_door_lock_${tag}`, makeRoundedBox(0.032 * S, 0.044 * S, 0.010 * S, 0.004 * S, 1, smooth), matFrame);
        lockPlate.position.set(-sgn * (doorW - 0.055 * S), 0.11 * S, -doorThick * 0.5 - 0.003 * S);
        doorOff.add(leaf, handle, lockPlate);

        for (let k = 0; k < 2; k++) {
            const hingeBarrel = makeMesh(`rear_hinge_${tag}_${k}`, new THREE.CylinderGeometry(0.010 * S, 0.010 * S, 0.042 * S, 8), matBrass);
            hingeBarrel.position.set(0, (k === 0 ? -1 : 1) * (doorH * 0.30), -doorThick * 0.45);
            doorOff.add(hingeBarrel);
        }
    }

    // 4. Upper Glass Vitrine Frame, LED Strips & Tempered Glass
    const vitrineMidY = L.lowerTopY + L.vitrineH * 0.5;
    const frameHalfW = L.counterW * 0.5 - L.postW * 0.5;
    const frameHalfD = L.counterD * 0.5 - L.postW * 0.5;

    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const post = markNamedPart(makeMesh(`vitrine_post_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, bakeConvexEdgeHighlight(makeRoundedBox(L.postW, L.vitrineH + 0.016 * S, L.postW, 0.010 * S, 2, smooth)), matFrame));
            post.position.set(sx * frameHalfW, vitrineMidY, sz * frameHalfD);
            animGroup.add(post);
        }
    }

    // Top Perimeter Counter Frame (Frames the top viewing glass without coplanar overlap)
    const topFrameY = L.counterH - L.topCapH * 0.5;
    const topRailFront = markNamedPart(makeMesh('counter_top_rail_f', makeRoundedBox(L.counterW + 0.018 * S, L.topCapH, 0.068 * S, 0.012 * S, 2, smooth), matFrame));
    topRailFront.position.set(0, topFrameY, L.counterD * 0.5 - 0.028 * S);
    const topRailBack = makeMesh('counter_top_rail_b', makeRoundedBox(L.counterW + 0.018 * S, L.topCapH, 0.068 * S, 0.012 * S, 2, smooth), matFrame);
    topRailBack.position.set(0, topFrameY, -L.counterD * 0.5 + 0.028 * S);
    animGroup.add(topRailFront, topRailBack);

    const sideTopSpanD = L.counterD - 0.124 * S;
    for (const sgn of [-1, 1]) {
        const sideRail = makeMesh(`counter_top_rail_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.068 * S, L.topCapH, sideTopSpanD, 0.010 * S, 2, smooth), matFrame);
        sideRail.position.set(sgn * (L.counterW * 0.5 - 0.028 * S), topFrameY, 0);
        animGroup.add(sideRail);
    }

    // Localized Showcase LED Strip tucked inside upper front rail
    const ledHousing = makeMesh('vitrine_led_housing', makeRoundedBox(L.counterW - L.postW * 2.4, 0.022 * S, 0.026 * S, 0.005 * S, 1, smooth), matFrame);
    ledHousing.position.set(0, L.counterH - L.topCapH - 0.012 * S, L.counterD * 0.5 - 0.064 * S);
    const ledStrip = markNamedPart(makeMesh('vitrine_led_strip', makeRoundedBox(L.counterW - L.postW * 2.8, 0.010 * S, 0.014 * S, 0.003 * S, 1, smooth), matLed, false));
    ledStrip.position.set(0, L.counterH - L.topCapH - 0.022 * S, L.counterD * 0.5 - 0.064 * S);
    animGroup.add(ledHousing, ledStrip);

    // Tempered Glass Panes (Front, Left, Right, Top — stepped cleanly inside frame)
    const glassFront = markNamedPart(makeMesh('vitrine_glass_front', makeRoundedBox(L.counterW - L.postW * 1.8, L.vitrineH - 0.016 * S, L.glassThick, 0.003 * S, 1, 2.6), matGlass, false));
    glassFront.position.set(0, vitrineMidY, L.counterD * 0.5 - L.postW * 0.5);
    const glassTop = markNamedPart(makeMesh('vitrine_glass_top', makeRoundedBox(L.counterW - 0.12 * S, L.glassThick, L.counterD - 0.12 * S, 0.003 * S, 1, 2.6), matGlass, false));
    glassTop.position.set(0, L.counterH - 0.014 * S, 0);
    animGroup.add(glassFront, glassTop);

    for (const sgn of [-1, 1]) {
        const glassSide = makeMesh(`vitrine_glass_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(L.glassThick, L.vitrineH - 0.016 * S, L.counterD - L.postW * 1.8, 0.003 * S, 1, 2.6), matGlass, false);
        glassSide.position.set(sgn * (L.counterW * 0.5 - L.postW * 0.5), vitrineMidY, 0);
        animGroup.add(glassSide);
    }

    // 5. Rear-Sliding Velvet Display Tray (prismatic_slide toward -Z for clerk access)
    const trayW = L.counterW - L.postW * 2.4;
    const trayD = L.counterD - L.postW * 2.2;
    const trayPivot = markNamedPart(mountPivotAtLocal('drawer_tray_pivot', animGroup, [0, L.lowerTopY + L.trayH * 0.5 + 0.004 * S, 0], {
        role: 'display_tray_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [-L.trayStroke, 0] }, defaultOpenRatio: openAmount
    }));
    const trayOff = makeOffsetGroup(trayPivot, 'drawer_tray_offset', { pos: [0, 0, -openAmount * L.trayStroke] });

    const trayBox = markNamedPart(makeMesh('display_velvet_tray', makeRecessedPanel(trayW, L.trayH, trayD, 0.026 * S, L.trayH * 0.65, 0.006 * S, { upAxis: '+y' }), matVelvet));
    const trayBackLip = makeMesh('display_tray_handle', bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.022 * S, 0.024 * S, 0.006 * S, 1, smooth)), matBrass);
    trayBackLip.position.set(0, 0, -trayD * 0.5 - 0.014 * S);
    trayOff.add(trayBox, trayBackLip);

    // Stylized Collector Display Stands & Plaque Cradles inside Lower Tray
    const standPositions = [-trayW * 0.27, trayW * 0.27];
    for (const [idx, sx] of standPositions.entries()) {
        const riser = makeMesh(`display_stand_base_${idx + 1}`, makeRoundedBox(0.32 * S, 0.026 * S, 0.16 * S, 0.008 * S, 2, smooth), matWood);
        riser.position.set(sx, 0.006 * S, 0.02 * S);
        const cradleL = makeMesh(`display_cradle_l_${idx + 1}`, makeRoundedBox(0.022 * S, 0.072 * S, 0.038 * S, 0.006 * S, 1, smooth), matBrass);
        cradleL.position.set(sx - 0.095 * S, 0.046 * S, 0.02 * S);
        const cradleR = makeMesh(`display_cradle_r_${idx + 1}`, makeRoundedBox(0.022 * S, 0.056 * S, 0.038 * S, 0.006 * S, 1, smooth), matBrass);
        cradleR.position.set(sx + 0.095 * S, 0.038 * S, 0.02 * S);
        const displayProp = makeMesh(`display_collector_silhouette_${idx + 1}`, bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, 0.040 * S, 0.030 * S, 0.010 * S, 2, smooth)), matFrame);
        displayProp.position.set(sx, 0.078 * S, 0.02 * S);
        displayProp.rotation.z = 0.08;
        const propStock = makeMesh(`display_collector_stock_${idx + 1}`, makeRoundedBox(0.10 * S, 0.048 * S, 0.026 * S, 0.008 * S, 2, smooth), matWood);
        propStock.position.set(sx + 0.11 * S, 0.062 * S, 0.02 * S);
        propStock.rotation.z = -0.22;
        const tagCard = makeMesh(`display_price_tag_${idx + 1}`, makeRoundedBox(0.075 * S, 0.034 * S, 0.012 * S, 0.003 * S, 1, smooth), matBrass);
        tagCard.position.set(sx, 0.024 * S, 0.125 * S);
        tagCard.rotation.x = -0.35;
        trayOff.add(riser, cradleL, cradleR, displayProp, propStock, tagCard);
    }

    // 6. Optional Mid-Tier Glass Display Shelf (shelfTiers === 2)
    if (L.shelfTiers >= 2) {
        const midShelfY = L.lowerTopY + L.vitrineH * 0.54;
        const midShelfW = L.counterW - L.postW * 2.2;
        const midShelfD = L.counterD * 0.56;
        const midGlass = markNamedPart(makeMesh('vitrine_mid_shelf_glass', makeRoundedBox(midShelfW, L.glassThick, midShelfD, 0.003 * S, 1, 2.6), matGlass, false));
        midGlass.position.set(0, midShelfY, 0.03 * S);
        animGroup.add(midGlass);

        for (const sx of [-1, 1]) {
            makeStrutBetween(`shelf_bracket_${sx > 0 ? 'l' : 'r'}`, [sx * frameHalfW, midShelfY - 0.012 * S, -midShelfD * 0.42], [sx * frameHalfW, midShelfY - 0.012 * S, midShelfD * 0.48], 0.010 * S, matBrass, { parent: animGroup, embed: 0.012 * S });
            const cushion = makeMesh(`mid_shelf_cushion_${sx > 0 ? 'l' : 'r'}`, makeRoundedBox(0.18 * S, 0.024 * S, 0.12 * S, 0.010 * S, 2, 2.2), matVelvet);
            cushion.position.set(sx * (midShelfW * 0.24), midShelfY + 0.016 * S, 0.03 * S);
            const opticTube = makeMesh(`mid_shelf_optic_${sx > 0 ? 'l' : 'r'}`, makeLatheProfile([[0, 0], [0.022 * S, 0], [0.022 * S, 0.04 * S], [0.015 * S, 0.06 * S], [0.015 * S, 0.12 * S], [0.026 * S, 0.14 * S], [0.026 * S, 0.18 * S], [0, 0.18 * S]], 12), matFrame);
            opticTube.rotation.z = Math.PI * 0.5;
            opticTube.position.set(sx * (midShelfW * 0.24) + 0.09 * S, midShelfY + 0.042 * S, 0.03 * S);
            animGroup.add(cushion, opticTube);
        }
    }

    // 7. Optional Countertop POS Register Terminal & Rubber Mat (hasPosTerminal)
    if (L.hasPosTerminal) {
        const posX = -L.counterW * 0.34;
        const posZ = -0.02 * S;
        const counterMat = makeMesh('counter_rubber_mat', makeRoundedBox(0.38 * S, 0.008 * S, 0.34 * S, 0.004 * S, 1, smooth), matRubber);
        counterMat.position.set(posX, L.counterH + 0.004 * S, posZ);
        const posBase = markNamedPart(makeMesh('pos_terminal_base', makeRoundedBox(0.20 * S, 0.032 * S, 0.18 * S, 0.010 * S, 2, smooth), matFrame));
        posBase.position.set(posX, L.counterH + 0.020 * S, posZ - 0.04 * S);
        const posNeck = makeMesh('pos_terminal_neck', makeRoundedBox(0.055 * S, 0.12 * S, 0.055 * S, 0.010 * S, 2, smooth), matFrame);
        posNeck.position.set(posX, L.counterH + 0.088 * S, posZ - 0.06 * S);
        const posMonitor = markNamedPart(makeMesh('pos_terminal_screen', bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.17 * S, 0.034 * S, 0.012 * S, 2, smooth)), matFrame));
        posMonitor.position.set(posX, L.counterH + 0.175 * S, posZ - 0.04 * S);
        posMonitor.rotation.set(-0.28, Math.PI, 0);
        mountSurfaceDecal('pos_screen_ui', posMonitor, posScreenMat, [0.21 * S, 0.14 * S], { face: '+z', surfaceOffset: 0.0045 });

        const bellBase = makeMesh('counter_service_bell_base', makeLatheProfile([[0, 0], [0.046 * S, 0], [0.044 * S, 0.014 * S], [0.036 * S, 0.044 * S], [0.010 * S, 0.056 * S], [0, 0.056 * S]], 12), matBrass);
        bellBase.position.set(L.counterW * 0.36, L.counterH, 0.14 * S);
        animGroup.add(counterMat, posBase, posNeck, posMonitor, bellBase);
    }

    // 8. Standard Sockets & Analytical Collider
    addSocket('tabletop_center', animGroup, [0, L.counterH, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('interior_socket', trayOff, [0, 0.02 * S, 0], [0, 0, 0], { accepts: ['pickup', 'prop_small', 'weapon_ranged'] });
    addSocket('slot_1', trayOff, [-trayW * 0.27, 0.08 * S, 0.02 * S], [0, 0, 0], { accepts: ['weapon_ranged', 'prop_small', 'pickup'] });
    addSocket('slot_2', trayOff, [trayW * 0.27, 0.08 * S, 0.02 * S], [0, 0, 0], { accepts: ['weapon_ranged', 'prop_small', 'pickup'] });
    addAutoCollider(animGroup, { name: 'col_counter_main', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}