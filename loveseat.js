// Asset: loveseat | Pack: interior | OpenPoly3D V1.0 Recipe
// Archetype: ergonomic_furniture (seating_lounge) | Rig: static_diorama
// Mid-century artisan 2-seater loveseat with turned legs, tufted/ribbed back, rear wood paneling & cozy throw accents.

export const meta = {
    id: 'loveseat',
    name: 'Cozy Artisan Loveseat',
    pack: 'interior',
    archetype: 'ergonomic_furniture',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.05, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['seating_two_person', 'lounge_sofa', 'cozy_decor'],
    sceneTags: ['loveseat', 'sofa', 'couch', 'seating', 'furniture', 'interior', 'living_room', 'wood', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'sage_walnut', options: ['sage_walnut', 'terracotta_oak', 'velvet_navy'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        widthSpan: { type: 'number', group: 'proportion', default: 1.56, min: 1.36, max: 1.76, step: 0.10 },
        hasThrowPillows: { type: 'boolean', group: 'structure', default: true },
        tuftingStyle: { type: 'select', group: 'structure', default: 'button_tufted', options: ['button_tufted', 'channel_ribbed', 'smooth_plush'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Sage & Walnut Classic', values: { colorway: 'sage_walnut', accentColor: '', widthSpan: 1.56, hasThrowPillows: true, tuftingStyle: 'button_tufted', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Studio Loveseat', values: { colorway: 'terracotta_oak', accentColor: '', widthSpan: 1.36, hasThrowPillows: false, tuftingStyle: 'smooth_plush', nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Grand Velvet Channel', values: { colorway: 'velvet_navy', accentColor: '', widthSpan: 1.76, hasThrowPillows: true, tuftingStyle: 'channel_ribbed', nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Evening Lounge Glow', values: { colorway: 'velvet_navy', accentColor: '#FF9E2C', widthSpan: 1.56, hasThrowPillows: true, tuftingStyle: 'channel_ribbed', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Clean Terracotta Tufted', values: { colorway: 'terracotta_oak', accentColor: '#D4A24C', widthSpan: 1.66, hasThrowPillows: false, tuftingStyle: 'button_tufted', nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['coffee_table', 'accent_armchair', 'floor_reading_lamp', 'living_room_credenza'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
        makeTaperedTube, makeSubdividedSheet, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['sage_walnut', 'terracotta_oak', 'velvet_navy'], 'sage_walnut');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const widthSpan = clamp(options.widthSpan, 1.36, 1.76, 1.56);
    const hasThrowPillows = options.hasThrowPillows !== undefined ? Boolean(options.hasThrowPillows) : true;
    const tuftingStyle = pick(options.tuftingStyle, ['button_tufted', 'channel_ribbed', 'smooth_plush'], 'button_tufted');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, widthSpan, hasThrowPillows, tuftingStyle, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        sage_walnut: {
            fabric: '#6E8B74', fabricAlt: '#D9B88F', throwBlanket: '#F2E7D5',
            wood: '#6E4726', woodDark: '#4D3018', brass: '#D4A24C', glow: '#FF9E2C'
        },
        terracotta_oak: {
            fabric: '#C46348', fabricAlt: '#E8D6BC', throwBlanket: '#5D736B',
            wood: '#9C6B3F', woodDark: '#754C28', brass: '#D8AB56', glow: '#FFB85C'
        },
        velvet_navy: {
            fabric: '#2E4A73', fabricAlt: '#D99B52', throwBlanket: '#E6DFD3',
            wood: '#563922', woodDark: '#3A2515', brass: '#DFB15B', glow: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.sage_walnut;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        totalW: widthSpan * S,
        totalD: 0.86 * S,
        legH: 0.18 * S,
        plinthBotY: 0.175 * S,
        plinthH: 0.105 * S,
        plinthTopY: 0.28 * S,
        seatCushH: 0.17 * S,
        seatH: 0.45 * S,
        armW: 0.135 * S,
        armH: 0.41 * S,
        innerW: (widthSpan - 0.27) * S,
        backFrameD: 0.11 * S,
        backFrameH: 0.55 * S,
        backCushH: 0.40 * S,
        backCushD: 0.16 * S,
        totalH: 0.84 * S,
        rLegBot: 0.017 * S,
        rLegTop: 0.031 * S,
        rBolster: 0.072 * S,
        rBtn: 0.015 * S
    });

    const smoothCush = roleProfile.smoothness ? Math.min(2.35, roleProfile.smoothness) : 2.25;

    const matFabric = makeMat('mat_sofa_fabric', 'primary_surface', {
        color: pal.fabric, roughness: 0.88, metalness: 0.01, microKind: 'cloth_fold'
    });
    const matAccent = makeMat('mat_sofa_accent', 'cloth_accent', {
        color: pal.fabricAlt, roughness: 0.84, metalness: 0.02, microKind: 'cloth'
    });
    const matThrow = makeMat('mat_sofa_throw', 'secondary_trim', {
        color: pal.throwBlanket, roughness: 0.90, metalness: 0.0, microKind: 'woven_basket'
    });
    const matWood = makeMat('mat_sofa_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.68, metalness: 0.03
    });
    const matWoodDark = makeMat('mat_sofa_wood_dark', 'wood_natural', {
        color: pal.woodDark, roughness: 0.72, metalness: 0.02
    });
    const matBrass = makeMat('mat_sofa_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matGlow = makeMat('mat_sofa_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.10,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.10,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const pillowDecalMat = makeCanvasDecal('mat_pillow_weave_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = 'rgba(255, 246, 229, 0.78)';
        ctx.lineWidth = Math.max(4, w * 0.025);
        const step = w * 0.25;
        for (let x = step * 0.5; x < w; x += step) {
            for (let y = step * 0.5; y < h; y += step) {
                ctx.beginPath();
                ctx.moveTo(x, y - step * 0.34);
                ctx.lineTo(x + step * 0.34, y);
                ctx.lineTo(x, y + step * 0.34);
                ctx.lineTo(x - step * 0.34, y);
                ctx.closePath();
                ctx.stroke();
            }
        }
        ctx.strokeStyle = 'rgba(72, 48, 26, 0.38)';
        ctx.lineWidth = Math.max(3, w * 0.018);
        ctx.strokeRect(w * 0.10, h * 0.10, w * 0.80, h * 0.80);
    }, { size: 256, roughness: 0.86, metalness: 0.0, transparent: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.sage_walnut;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_sofa_fabric) matByName.mat_sofa_fabric.color.set(p.fabric);
        if (matByName.mat_sofa_accent) matByName.mat_sofa_accent.color.set(p.fabricAlt);
        if (matByName.mat_sofa_throw) matByName.mat_sofa_throw.color.set(p.throwBlanket);
        if (matByName.mat_sofa_wood) matByName.mat_sofa_wood.color.set(p.wood);
        if (matByName.mat_sofa_wood_dark) matByName.mat_sofa_wood_dark.color.set(p.woodDark);
        if (matByName.mat_sofa_brass) matByName.mat_sofa_brass.color.set(p.brass);
        if (matByName.mat_sofa_glow) {
            matByName.mat_sofa_glow.color.set(g);
            setDayEmissive(matByName.mat_sofa_glow, g, 0.10);
            setNightEmissive(matByName.mat_sofa_glow, g, 1.45);
        }
    });

    // 1. Turned Mid-Century Legs, Brass Ferrules & Continuous H-Stretcher Frame
    const legGeo = makeLatheProfile([
        [0, 0], [L.rLegBot, 0], [L.rLegBot * 1.12, 0.045 * S],
        [L.rLegTop * 0.92, L.legH * 0.72], [L.rLegTop, L.legH + 0.03 * S], [0, L.legH + 0.03 * S]
    ], 12);
    const ferruleGeo = makeLatheProfile([
        [0, 0], [L.rLegBot + 0.0025 * S, 0], [L.rLegBot * 1.18 + 0.0025 * S, 0.052 * S],
        [L.rLegBot * 1.12, 0.056 * S], [0, 0.056 * S]
    ], 12);
    const legOffX = L.totalW * 0.5 - 0.11 * S;
    const legOffZ = L.totalD * 0.5 - 0.11 * S;
    for (const sx of [-1, 1]) {
        const sTag = sx > 0 ? 'l' : 'r';
        for (const sz of [-1, 1]) {
            const zTag = sz > 0 ? 'f' : 'b';
            const lx = sx * legOffX;
            const lz = sz * legOffZ;
            const leg = markNamedPart(makeMesh(`sofa_leg_${sTag}_${zTag}`, legGeo, matWood));
            leg.position.set(lx, 0, lz);
            leg.rotation.set(sz * 0.055, 0, -sx * 0.055);
            const fer = makeMesh(`sofa_ferrule_${sTag}_${zTag}`, ferruleGeo, matBrass);
            fer.position.set(lx, 0, lz);
            fer.rotation.set(sz * 0.055, 0, -sx * 0.055);
            animGroup.add(leg, fer);
        }
        makeStrutBetween(
            `sofa_stretcher_side_${sTag}`,
            [sx * (legOffX - 0.004 * S), 0.11 * S, -legOffZ + 0.004 * S],
            [sx * (legOffX - 0.004 * S), 0.11 * S, legOffZ - 0.004 * S],
            0.014 * S, matWoodDark, { parent: animGroup, embed: 0.018 * S }
        );
    }
    makeStrutBetween(
        'sofa_stretcher_cross',
        [-legOffX + 0.004 * S, 0.11 * S, 0],
        [legOffX - 0.004 * S, 0.11 * S, 0],
        0.015 * S, matWoodDark, { parent: animGroup, embed: 0.02 * S }
    );
    legGeo.dispose();
    ferruleGeo.dispose();

    // 2. Perimeter Wood Plinth, Front Apron Rail & Under-Plinth Ambient LED
    const plinthY = L.plinthBotY + L.plinthH * 0.5;
    const plinthBase = markNamedPart(makeMesh(
        'sofa_plinth_base',
        bakeConvexEdgeHighlight(makeRoundedBox(L.totalW - 0.02 * S, L.plinthH, L.totalD - 0.04 * S, 0.018 * S, 2, 2.5)),
        matWood
    ));
    plinthBase.position.set(0, plinthY, 0);
    const frontApron = makeMesh(
        'sofa_front_apron',
        bakeConvexEdgeHighlight(makeRoundedBox(L.totalW - 0.06 * S, L.plinthH * 0.72, 0.026 * S, 0.008 * S, 2, 2.5)),
        matWoodDark
    );
    frontApron.position.set(0, plinthY - 0.006 * S, L.totalD * 0.5 - 0.016 * S);
    const ledHousing = makeMesh(
        'sofa_led_housing',
        makeRoundedBox(L.innerW * 0.76, 0.016 * S, 0.026 * S, 0.004 * S, 1, 2.6),
        matWoodDark
    );
    ledHousing.position.set(0, L.plinthBotY - 0.004 * S, L.totalD * 0.5 - 0.09 * S);
    const ledStrip = makeMesh(
        'sofa_ambient_led',
        makeRoundedBox(L.innerW * 0.72, 0.008 * S, 0.014 * S, 0.003 * S, 1, 2.6),
        matGlow, false
    );
    ledStrip.position.set(0, L.plinthBotY - 0.011 * S, L.totalD * 0.5 - 0.09 * S);
    animGroup.add(plinthBase, frontApron, ledHousing, ledStrip);

    // 3. Sculpted Armrests with Exterior Wood Accent Rails & Brass Escutcheons
    const pinGeo = makeLatheProfile([[0, 0], [0.010 * S, 0], [0.011 * S, 0.008 * S], [0.006 * S, 0.012 * S], [0, 0.012 * S]], 10);
    const armCenterY = L.plinthBotY + 0.015 * S + L.armH * 0.5;
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const ax = sx * (L.totalW * 0.5 - L.armW * 0.5);
        const armMesh = markNamedPart(makeMesh(
            `sofa_armrest_${tag}`,
            makeRoundedBox(L.armW, L.armH, L.totalD - 0.02 * S, 0.044 * S, 3, smoothCush),
            matFabric
        ));
        armMesh.position.set(ax, armCenterY, -0.005 * S);
        const sideWood = makeMesh(
            `sofa_arm_wood_trim_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, L.armH * 0.62, L.totalD * 0.74, 0.007 * S, 2, 2.5)),
            matWood
        );
        sideWood.position.set(ax + sx * (L.armW * 0.5 + 0.004 * S), armCenterY - 0.035 * S, -0.01 * S);
        animGroup.add(armMesh, sideWood);
        for (const sz of [-1, 1]) {
            const pin = makeMesh(`sofa_arm_pin_${tag}_${sz > 0 ? 'f' : 'b'}`, pinGeo, matBrass);
            pin.position.set(ax + sx * (L.armW * 0.5 + 0.014 * S), armCenterY - 0.035 * S, sz * (L.totalD * 0.28) - 0.01 * S);
            pin.rotation.z = -sx * Math.PI * 0.5;
            animGroup.add(pin);
        }
    }
    pinGeo.dispose();

    // 4. Backrest Structural Shell & Detailed Rear Wainscoting Panel (-Z View Polish)
    const backTilt = -0.10;
    const backCenterY = L.plinthTopY + L.backFrameH * 0.5 - 0.02 * S;
    const backCenterZ = -L.totalD * 0.5 + 0.085 * S;
    const backShell = markNamedPart(makeMesh(
        'sofa_back_shell',
        makeRoundedBox(L.innerW + 0.06 * S, L.backFrameH, L.backFrameD, 0.028 * S, 2, 2.4),
        matFabric
    ));
    backShell.position.set(0, backCenterY, backCenterZ);
    backShell.rotation.x = backTilt;
    animGroup.add(backShell);

    const rearPanel = markNamedPart(makeMesh(
        'sofa_rear_wood_panel',
        makeRecessedPanel(L.innerW - 0.02 * S, L.backFrameH - 0.07 * S, 0.034 * S, 0.042 * S, 0.016 * S, 0.006 * S),
        matWood
    ));
    rearPanel.position.set(0, backCenterY - 0.01 * S, backCenterZ - L.backFrameD * 0.5 - 0.008 * S);
    rearPanel.rotation.set(-backTilt, Math.PI, 0);
    animGroup.add(rearPanel);

    for (const mx of [-0.28, 0, 0.28]) {
        const mullion = makeMesh(
            `sofa_rear_mullion_${mx < 0 ? 'r' : mx > 0 ? 'l' : 'c'}`,
            makeRoundedBox(0.028 * S, L.backFrameH - 0.14 * S, 0.018 * S, 0.005 * S, 1, 2.6),
            matWoodDark
        );
        mullion.position.set(mx * L.innerW, backCenterY - 0.01 * S, backCenterZ - L.backFrameD * 0.5 - 0.018 * S);
        mullion.rotation.x = backTilt;
        animGroup.add(mullion);
    }
    for (const sx of [-1, 1]) {
        const badge = makeMesh(
            `sofa_rear_bracket_${sx > 0 ? 'l' : 'r'}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.075 * S, 0.032 * S, 0.016 * S, 0.005 * S, 1, 2.5)),
            matBrass
        );
        badge.position.set(sx * (L.innerW * 0.44), L.plinthTopY + 0.02 * S, backCenterZ - L.backFrameD * 0.5 - 0.014 * S);
        animGroup.add(badge);
    }

    // 5. Twin Plush Seat Cushions with Stitched Piping Welt
    const seatCushW = L.innerW * 0.5 - 0.007 * S;
    const seatCushD = L.totalD - L.backFrameD - 0.03 * S;
    const seatCushY = L.plinthTopY + L.seatCushH * 0.5 - 0.006 * S;
    const seatCushZ = 0.075 * S;
    const seatCushGeo = makeRoundedBox(seatCushW, L.seatCushH, seatCushD, 0.062 * S, 3, smoothCush);
    const hw = seatCushW * 0.5 - 0.022 * S;
    const hd = seatCushD * 0.5 - 0.022 * S;
    const pipePts = [
        [-hw, 0, -hd], [hw, 0, -hd], [hw, 0, hd], [-hw, 0, hd]
    ];
    const seatPipeGeo = makeTaperedTube(pipePts, 0.0085 * S, 24, 6, { closed: true });
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const cx = sx * (L.innerW * 0.25);
        const cush = markNamedPart(makeMesh(`sofa_seat_cushion_${tag}`, seatCushGeo, matFabric));
        cush.position.set(cx, seatCushY, seatCushZ);
        const pipe = makeMesh(`sofa_seat_piping_${tag}`, seatPipeGeo, matAccent);
        pipe.position.set(cx, seatCushY + L.seatCushH * 0.44, seatCushZ);
        animGroup.add(cush, pipe);
    }
    seatCushGeo.dispose();
    seatPipeGeo.dispose();

    // 6. Twin Backrest Cushions + Structural Tufting Style (button_tufted | channel_ribbed | smooth_plush)
    const backCushW = L.innerW * 0.5 - 0.008 * S;
    const backCushY = L.seatH + L.backCushH * 0.5 - 0.032 * S;
    const backCushZ = -L.totalD * 0.5 + 0.215 * S;
    const backCushTilt = -0.15;
    const backCushGeo = makeRoundedBox(backCushW, L.backCushH, L.backCushD, 0.064 * S, 3, smoothCush);
    const btnGeo = makeLatheProfile([[0, 0], [L.rBtn, 0], [L.rBtn * 0.92, 0.011 * S], [0, 0.014 * S]], 10);

    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const cx = sx * (L.innerW * 0.25);
        const bCush = markNamedPart(makeMesh(`sofa_back_cushion_${tag}`, backCushGeo, matFabric));
        bCush.position.set(cx, backCushY, backCushZ);
        bCush.rotation.x = backCushTilt;
        animGroup.add(bCush);

        if (tuftingStyle === 'button_tufted') {
            const offsets = [[-0.24, 0.18], [0.24, 0.18], [0, -0.16]];
            for (const [idx, [ox, oy]] of offsets.entries()) {
                const dy = oy * L.backCushH;
                const dz = L.backCushD * 0.5 - 0.006 * S;
                const wy = backCushY + dy * Math.cos(backCushTilt) - dz * Math.sin(backCushTilt);
                const wz = backCushZ + dy * Math.sin(backCushTilt) + dz * Math.cos(backCushTilt);
                const btn = makeMesh(`sofa_tuft_btn_${tag}_${idx}`, btnGeo, matBrass);
                btn.position.set(cx + ox * backCushW, wy, wz);
                btn.rotation.x = Math.PI * 0.5 + backCushTilt;
                animGroup.add(btn);
            }
        } else if (tuftingStyle === 'channel_ribbed') {
            const ribCount = 4;
            const ribW = (backCushW - 0.08 * S) / ribCount;
            const ribGeo = makeRoundedBox(ribW * 0.86, L.backCushH * 0.84, 0.036 * S, 0.016 * S, 2, 2.2);
            for (let i = 0; i < ribCount; i++) {
                const rx = cx - (backCushW - 0.08 * S) * 0.5 + ribW * (i + 0.5);
                const dz = L.backCushD * 0.5 - 0.008 * S;
                const rib = makeMesh(`sofa_channel_rib_${tag}_${i}`, ribGeo, matFabric);
                rib.position.set(rx, backCushY - dz * Math.sin(backCushTilt), backCushZ + dz * Math.cos(backCushTilt));
                rib.rotation.x = backCushTilt;
                animGroup.add(rib);
            }
            ribGeo.dispose();
        } else {
            const bhw = backCushW * 0.5 - 0.024 * S;
            const bhh = L.backCushH * 0.5 - 0.024 * S;
            const bPipePts = [[-bhw, -bhh, 0], [bhw, -bhh, 0], [bhw, bhh, 0], [-bhw, bhh, 0]];
            const bPipeGeo = makeTaperedTube(bPipePts, 0.008 * S, 24, 6, { closed: true });
            const dz = L.backCushD * 0.44;
            const bPipe = makeMesh(`sofa_back_piping_${tag}`, bPipeGeo, matAccent);
            bPipe.position.set(cx, backCushY - dz * Math.sin(backCushTilt), backCushZ + dz * Math.cos(backCushTilt));
            bPipe.rotation.x = backCushTilt;
            animGroup.add(bPipe);
            bPipeGeo.dispose();
        }
    }
    backCushGeo.dispose();
    btnGeo.dispose();

    // 7. Cozy Hero Asymmetry: Woven Throw Pillow, Cylindrical Bolster & Draped Knit Blanket
    if (hasThrowPillows) {
        const sqPillow = markNamedPart(makeMesh(
            'sofa_throw_pillow_l',
            makeRoundedBox(0.31 * S, 0.29 * S, 0.11 * S, 0.048 * S, 3, 2.2),
            matAccent
        ));
        sqPillow.position.set(L.innerW * 0.5 - 0.18 * S, L.seatH + 0.13 * S, -0.07 * S);
        sqPillow.rotation.set(-0.22, -0.44, 0.09);
        animGroup.add(sqPillow);
        mountSurfaceDecal('sofa_pillow_decal', sqPillow, pillowDecalMat, [0.23 * S, 0.21 * S], {
            face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto'
        });

        const bolLen = 0.34 * S;
        const bolGeo = makeLatheProfile([
            [0, -bolLen * 0.5], [L.rBolster * 0.65, -bolLen * 0.5], [L.rBolster, -bolLen * 0.40],
            [L.rBolster * 1.03, 0], [L.rBolster, bolLen * 0.40], [L.rBolster * 0.65, bolLen * 0.5], [0, bolLen * 0.5]
        ], 14);
        const bolster = markNamedPart(makeMesh('sofa_bolster_r', bolGeo, matAccent));
        bolster.position.set(-L.innerW * 0.5 + 0.105 * S, L.seatH + L.rBolster - 0.012 * S, 0.04 * S);
        bolster.rotation.set(Math.PI * 0.5, 0.14, 0);
        animGroup.add(bolster);
        bolGeo.dispose();

        const throwTop = makeMesh(
            'sofa_throw_blanket_top',
            makeSubdividedSheet(0.32 * S, L.armW + 0.06 * S, 0.022 * S, {
                segX: 8, segY: 6, curveZ: 0.028 * S, pleatAmp: 0.006 * S, pleatCount: 4, centered: true
            }),
            matThrow
        );
        const rArmX = -(L.totalW * 0.5 - L.armW * 0.5);
        const rArmTopY = armCenterY + L.armH * 0.5 + 0.008 * S;
        throwTop.position.set(rArmX, rArmTopY, 0.09 * S);
        throwTop.rotation.set(Math.PI * 0.5, 0, Math.PI * 0.5);

        const throwDrape = markNamedPart(makeMesh(
            'sofa_throw_blanket_drape',
            makeSubdividedSheet(0.32 * S, 0.32 * S, 0.020 * S, {
                segX: 8, segY: 8, curveZ: 0.018 * S, slopeZ: 0.015 * S, pleatAmp: 0.008 * S, pleatCount: 4, centered: false
            }),
            matThrow
        ));
        throwDrape.position.set(rArmX - L.armW * 0.5 - 0.014 * S, rArmTopY - 0.018 * S, 0.09 * S);
        throwDrape.rotation.set(0, -Math.PI * 0.5, 0);
        animGroup.add(throwTop, throwDrape);
    }

    // 8. Ergonomic Seating Sockets & Multi-Box Analytical Colliders
    addSocket('seat_point', animGroup, [0, L.seatH, 0.06 * S], [0, 0, 0], { accepts: ['character_rider', 'prop_small'] });
    addSocket('seat_point_1', animGroup, [-L.innerW * 0.24, L.seatH, 0.06 * S], [0, 0, 0], { accepts: ['character_rider', 'prop_small'] });
    addSocket('seat_point_2', animGroup, [L.innerW * 0.24, L.seatH, 0.06 * S], [0, 0, 0], { accepts: ['character_rider', 'prop_small'] });

    addCollider({
        name: 'col_loveseat_base', type: 'box', parentNode: animGroup,
        center: [0, L.seatH * 0.5, 0], halfExtents: [L.totalW * 0.5, L.seatH * 0.5, L.totalD * 0.5], layer: 'prop'
    });
    addCollider({
        name: 'col_loveseat_backrest', type: 'box', parentNode: animGroup,
        center: [0, (L.seatH + L.totalH) * 0.5, -L.totalD * 0.5 + 0.14 * S],
        halfExtents: [L.totalW * 0.5, (L.totalH - L.seatH) * 0.5, 0.14 * S], layer: 'prop'
    });
    for (const sx of [-1, 1]) {
        addCollider({
            name: `col_loveseat_arm_${sx > 0 ? 'l' : 'r'}`, type: 'box', parentNode: animGroup,
            center: [sx * (L.totalW * 0.5 - L.armW * 0.5), armCenterY, 0],
            halfExtents: [L.armW * 0.5, L.armH * 0.5, L.totalD * 0.48], layer: 'prop'
        });
    }

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}