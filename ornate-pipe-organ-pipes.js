// Asset: ornate_pipe_organ_pipes | Pack: music_stage | OpenPoly3D V1.0 Recipe
// Baroque-Gothic carved pipe organ facade with graduated gilded/tin pipes, recessed console, bellows bay & sconces.
export const meta = {
    id: 'ornate_pipe_organ_pipes',
    name: 'Ornate Pipe Organ Pipes',
    pack: 'music_stage',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.45, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['musical_instrument', 'openable_console', 'stage_backdrop', 'acoustic_pipe_organ'],
    sceneTags: ['pipe_organ', 'organ_pipes', 'music_stage', 'cathedral', 'baroque', 'gothic', 'brass', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'cathedral_walnut', options: ['cathedral_walnut', 'royal_ivory', 'gothic_ebony'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        widthSpan: { type: 'number', group: 'proportion', default: 2.10, min: 1.70, max: 2.50, step: 0.20 },
        pipeTiers: { type: 'select', group: 'structure', default: 'triple_tower', options: ['compact_chapel', 'triple_tower', 'grand_cathedral'] },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Cathedral Triple Tower',
            values: { colorway: 'cathedral_walnut', accentColor: '', widthSpan: 2.10, pipeTiers: 'triple_tower', openAmount: 0.0, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Chapel Organ',
            values: { colorway: 'royal_ivory', accentColor: '', widthSpan: 1.70, pipeTiers: 'compact_chapel', openAmount: 0.0, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Cathedral Open',
            values: { colorway: 'cathedral_walnut', accentColor: '', widthSpan: 2.50, pipeTiers: 'grand_cathedral', openAmount: 0.8, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Candlelit Midnight Recital',
            values: { colorway: 'gothic_ebony', accentColor: '#FF9E2C', widthSpan: 2.10, pipeTiers: 'grand_cathedral', openAmount: 0.5, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Royal Ivory Chamber',
            values: { colorway: 'royal_ivory', accentColor: '#00E5FF', widthSpan: 1.90, pipeTiers: 'compact_chapel', openAmount: 0.4, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['baroque_organ_bench', 'gilded_conductor_lectern', 'cathedral_choir_stall', 'brass_chandelier_stage'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, lodSeg, strictLayout,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeGroup, mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile,
        makeTaperedTube, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['cathedral_walnut', 'royal_ivory', 'gothic_ebony'], 'cathedral_walnut');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const widthSpan = clamp(options.widthSpan, 1.70, 2.50, 2.10);
    const pipeTiers = pick(options.pipeTiers, ['compact_chapel', 'triple_tower', 'grand_cathedral'], 'triple_tower');
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, widthSpan, pipeTiers, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        cathedral_walnut: {
            wood: '#6E4326', woodDark: '#472916', gold: '#D8A64A', tin: '#C0CAD4',
            bronze: '#4C3E32', ivory: '#F6F0E1', ebony: '#242228', bellows: '#7F2B34', glow: '#FF9E2C'
        },
        royal_ivory: {
            wood: '#DFD2BC', woodDark: '#B39F82', gold: '#DFB054', tin: '#CFD8E2',
            bronze: '#6A5844', ivory: '#FFF9EE', ebony: '#2C2A32', bellows: '#2F5E8C', glow: '#FFD56B'
        },
        gothic_ebony: {
            wood: '#332E38', woodDark: '#1F1B24', gold: '#CFA049', tin: '#AEB8C4',
            bronze: '#3D373A', ivory: '#EFE8D8', ebony: '#16141A', bellows: '#6A2338', glow: '#FF7838'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.cathedral_walnut;
    const glowHex = resolveHex(accentColor, pal.glow);

    const isTriple = pipeTiers === 'triple_tower' || pipeTiers === 'grand_cathedral';
    const isGrand = pipeTiers === 'grand_cathedral';

    const L = strictLayout({
        S,
        caseW: widthSpan * S,
        baseW: widthSpan * 0.84 * S,
        baseH: 1.08 * S,
        baseD: 0.86 * S,
        plinthH1: 0.08 * S,
        plinthH2: 0.06 * S,
        consoleY: 0.78 * S,
        consoleW: Math.min(widthSpan * 0.68, 1.38) * S,
        consoleD: 0.34 * S,
        beltH: 0.14 * S,
        upperH: (isGrand ? 1.72 : isTriple ? 1.56 : 1.38) * S,
        upperD: 0.68 * S,
        corniceH: 0.13 * S,
        drawerW: Math.min(widthSpan * 0.44, 0.82) * S,
        drawerH: 0.12 * S,
        drawerD: 0.48 * S,
        drawerStroke: 0.28 * S,
        rearBayW: widthSpan * 0.62 * S,
        rearBayH: 0.72 * S,
        rearBayD: 0.20 * S,
        sm: clamp(roleProfile.smoothness, 2.25, 2.6, 2.45)
    });

    const matWood = makeMat('mat_organ_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.70, metalness: 0.02, microKind: 'wood', weathering: 'subtle'
    });
    const matWoodDark = makeMat('mat_organ_wood_dark', 'secondary_trim', {
        color: pal.woodDark, roughness: 0.76, metalness: 0.02, microKind: 'wood', weathering: 'subtle'
    });
    const matGold = makeMat('mat_pipe_gold', 'primary_surface', {
        color: pal.gold, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_y'
    });
    const matTin = makeMat('mat_pipe_tin', 'metal_hardware', {
        color: pal.tin, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88, aoAxis: 'radial_y'
    });
    const matBronze = makeMat('mat_bronze_dark', 'metal_hardware', {
        color: pal.bronze, roughness: 0.36, metalness: 0.50, hdrMetalness: 0.82
    });
    const matIvory = makeMat('mat_ivory_key', 'secondary_trim', {
        color: pal.ivory, roughness: 0.42, metalness: 0.02
    });
    const matEbony = makeMat('mat_ebony_key', 'secondary_trim', {
        color: pal.ebony, roughness: 0.34, metalness: 0.04
    });
    const matBellows = makeMat('mat_leather_bellows', 'cloth_accent', {
        color: pal.bellows, roughness: 0.84, metalness: 0.02, microKind: 'leather'
    });
    const matGlass = makeMat('mat_lantern_glass', 'glass_clear', {
        color: '#E0F4FF', roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.38, side: THREE.FrontSide, depthWrite: false
    });
    const matGlow = makeMat('mat_sconce_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matScoreDecal = makeCanvasDecal('mat_organ_score_decal', (ctx, w, h) => {
        ctx.fillStyle = '#F3E6C8';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#7A5430';
        ctx.lineWidth = 6;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = '#3B2514';
        ctx.fillRect(w * 0.5 - 2, 14, 4, h - 28);
        ctx.font = 'bold 26px serif';
        ctx.textAlign = 'center';
        ctx.fillText('TOCCATA IN D', w * 0.26, 48, w * 0.42);
        ctx.fillText('OPUS XII', w * 0.74, 48, w * 0.42);
        ctx.strokeStyle = '#4A3828';
        ctx.lineWidth = 2;
        for (let page = 0; page < 2; page++) {
            const x0 = page === 0 ? 28 : w * 0.5 + 18;
            const pw = w * 0.5 - 46;
            for (let s = 0; s < 5; s++) {
                const sy = 76 + s * 82;
                for (let ln = 0; ln < 5; ln++) {
                    ctx.beginPath();
                    ctx.moveTo(x0, sy + ln * 10);
                    ctx.lineTo(x0 + pw, sy + ln * 10);
                    ctx.stroke();
                }
                ctx.fillStyle = '#2A1B10';
                for (let n = 0; n < 7; n++) {
                    const nx = x0 + 18 + n * (pw - 30) / 6;
                    const ny = sy + ((n * 3 + s * 2 + page) % 5) * 10;
                    ctx.beginPath();
                    ctx.ellipse(nx, ny, 6, 4.5, -0.3, 0, Math.PI * 2);
                    ctx.fill();
                    ctx.fillRect(nx + 4.5, ny - 24, 2, 24);
                }
            }
        }
    }, { width: 512, height: 384, roughness: 0.78, transparent: false, nightEmissive: glowHex, nightEmissiveIntensity: 0.25 });

    const matPlaqueDecal = makeCanvasDecal('mat_organ_plaque_decal', (ctx, w, h) => {
        ctx.fillStyle = '#2E2216';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#E5B95C';
        ctx.lineWidth = 10;
        ctx.strokeRect(12, 12, w - 24, h - 24);
        ctx.strokeStyle = '#B88936';
        ctx.lineWidth = 3;
        ctx.strokeRect(24, 24, w - 48, h - 48);
        ctx.fillStyle = '#F2CA72';
        ctx.font = 'bold 44px serif';
        ctx.textAlign = 'center';
        ctx.fillText('GRAND ORGANUM', w * 0.5, h * 0.48, w - 80);
        ctx.font = 'bold 26px serif';
        ctx.fillStyle = '#D6AD58';
        ctx.fillText('ANNO MDCCCLXXXIV', w * 0.5, h * 0.77, w - 90);
    }, { width: 512, height: 160, roughness: 0.30, metalness: 0.45, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.cathedral_walnut;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_organ_wood) matByName.mat_organ_wood.color.set(p.wood);
        if (matByName.mat_organ_wood_dark) matByName.mat_organ_wood_dark.color.set(p.woodDark);
        if (matByName.mat_pipe_gold) matByName.mat_pipe_gold.color.set(p.gold);
        if (matByName.mat_pipe_tin) matByName.mat_pipe_tin.color.set(p.tin);
        if (matByName.mat_bronze_dark) matByName.mat_bronze_dark.color.set(p.bronze);
        if (matByName.mat_ivory_key) matByName.mat_ivory_key.color.set(p.ivory);
        if (matByName.mat_ebony_key) matByName.mat_ebony_key.color.set(p.ebony);
        if (matByName.mat_leather_bellows) matByName.mat_leather_bellows.color.set(p.bellows);
        if (matByName.mat_sconce_glow) {
            matByName.mat_sconce_glow.color.set(g);
            setDayEmissive(matByName.mat_sconce_glow, g, 0.22);
            setNightEmissive(matByName.mat_sconce_glow, g, 1.55);
        }
        if (matByName.mat_organ_score_decal) {
            setNightEmissive(matByName.mat_organ_score_decal, g, 0.25);
        }
    });

    const baseGroup = makeGroup('organ_base_assembly');
    const upperGroup = makeGroup('organ_upper_assembly');
    animGroup.add(baseGroup, upperGroup);

    // ---- 1. Stepped Plinth & Lower Wainscot Cabinet ----
    const plinthBot = markNamedPart(makeMesh(
        'organ_plinth_bot',
        makeRoundedBox(L.baseW + 0.14 * S, L.plinthH1, L.baseD + 0.12 * S, 0.018 * S, 2, L.sm),
        matWoodDark
    ));
    plinthBot.position.set(0, L.plinthH1 * 0.5, 0);
    const plinthTop = makeMesh(
        'organ_plinth_top',
        makeRoundedBox(L.baseW + 0.06 * S, L.plinthH2, L.baseD + 0.05 * S, 0.014 * S, 2, L.sm),
        matWood
    );
    plinthTop.position.set(0, L.plinthH1 + L.plinthH2 * 0.5 - 0.004 * S, 0);
    baseGroup.add(plinthBot, plinthTop);

    const plinthTopY = L.plinthH1 + L.plinthH2 - 0.006 * S;
    const lowerBodyH = L.baseH - plinthTopY;
    const baseCore = markNamedPart(makeMesh(
        'organ_base_case',
        makeRoundedBox(L.baseW, lowerBodyH, L.baseD, 0.018 * S, 2, L.sm),
        matWood
    ));
    baseCore.position.set(0, plinthTopY + lowerBodyH * 0.5, 0);
    baseGroup.add(baseCore);

    // Lower front wainscoting frame & flanking pilasters
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const pil = makeMesh(
            `organ_base_pilaster_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, lowerBodyH + 0.01 * S, 0.10 * S, 0.014 * S, 2, L.sm)),
            matWoodDark
        );
        pil.position.set(sgn * (L.baseW * 0.5 - 0.04 * S), plinthTopY + lowerBodyH * 0.5, L.baseD * 0.5 - 0.02 * S);
        const cap = makeMesh(
            `organ_base_pilaster_cap_${tag}`,
            makeRoundedBox(0.13 * S, 0.045 * S, 0.12 * S, 0.008 * S, 1, 2.5),
            matGold
        );
        cap.position.set(pil.position.x, L.baseH - 0.03 * S, pil.position.z + 0.006 * S);
        baseGroup.add(pil, cap);

        const sidePanel = makeMesh(
            `organ_side_wainscot_${tag}`,
            makeRecessedPanel(0.045 * S, lowerBodyH * 0.74, L.baseD * 0.72, 0.05 * S, 0.022 * S, 0.006 * S, { upAxis: sgn > 0 ? '+x' : '-x' }),
            matWoodDark
        );
        sidePanel.position.set(sgn * (L.baseW * 0.5 + 0.008 * S), plinthTopY + lowerBodyH * 0.5, 0);
        baseGroup.add(sidePanel);
    }

    // Bass Foot Pedalboard at front base
    const pedalFrameW = L.consoleW * 0.74;
    const pedalFrame = markNamedPart(makeMesh(
        'organ_pedalboard_frame',
        makeRoundedBox(pedalFrameW, 0.075 * S, 0.26 * S, 0.012 * S, 2, L.sm),
        matWoodDark
    ));
    pedalFrame.position.set(0, 0.038 * S, L.baseD * 0.5 + 0.10 * S);
    baseGroup.add(pedalFrame);

    const pedalCount = 9;
    const pedalSpan = pedalFrameW - 0.14 * S;
    for (let i = 0; i < pedalCount; i++) {
        const px = -pedalSpan * 0.5 + (i / (pedalCount - 1)) * pedalSpan;
        const isSharp = i % 2 === 1;
        const pKey = makeMesh(
            `organ_foot_pedal_${i}`,
            makeRoundedBox(0.032 * S, isSharp ? 0.042 * S : 0.028 * S, isSharp ? 0.13 * S : 0.20 * S, 0.006 * S, 1, 2.5),
            isSharp ? matEbony : matWood
        );
        pKey.position.set(px, 0.078 * S + (isSharp ? 0.012 * S : 0.005 * S), L.baseD * 0.5 + (isSharp ? 0.07 * S : 0.11 * S));
        baseGroup.add(pKey);
    }

    // ---- 2. Slide-Out Sheet Music Drawer (prismatic_slide) ----
    const drawerY = 0.50 * S;
    const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_sheet_pivot', baseGroup, [0, drawerY, L.baseD * 0.5 - 0.02 * S], {
        role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [0, L.drawerStroke] }, defaultOpenRatio: openAmount
    }));
    const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_sheet_offset', { pos: [0, 0, openAmount * L.drawerStroke] });
    const drawerBox = markNamedPart(makeMesh(
        'organ_drawer_box',
        makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.024 * S, L.drawerH * 0.76, 0.006 * S, { upAxis: '+y' }),
        matWood
    ));
    drawerBox.position.set(0, 0, -L.drawerD * 0.5);
    const drawerFront = makeMesh(
        'organ_drawer_front',
        bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.024 * S, L.drawerH + 0.018 * S, 0.028 * S, 0.008 * S, 2, L.sm)),
        matWoodDark
    );
    drawerFront.position.set(0, 0, 0.014 * S);
    const drawerTrim = makeMesh(
        'organ_drawer_trim',
        makeRoundedBox(L.drawerW * 0.78, L.drawerH * 0.58, 0.012 * S, 0.004 * S, 1, 2.5),
        matGold
    );
    drawerTrim.position.set(0, 0, 0.026 * S);
    for (const sgn of [-1, 1]) {
        const pull = makeMesh(
            `organ_drawer_pull_${sgn > 0 ? 'l' : 'r'}`,
            makeLatheProfile([[0, 0], [0.016 * S, 0], [0.012 * S, 0.014 * S], [0.022 * S, 0.026 * S], [0.014 * S, 0.036 * S], [0, 0.036 * S]], 10),
            matGold
        );
        pull.rotation.x = Math.PI * 0.5;
        pull.position.set(sgn * L.drawerW * 0.28, 0, 0.028 * S);
        drawerOff.add(pull);
    }
    drawerOff.add(drawerBox, drawerFront, drawerTrim);

    // ---- 3. Recessed Organ Console, Two-Tier Manuals & Hinged Fallboard (lid_pivot) ----
    const consoleFrontZ = L.baseD * 0.5 + L.consoleD * 0.56;
    const consoleShelf = markNamedPart(makeMesh(
        'organ_console_shelf',
        makeRecessedPanel(L.consoleW, 0.11 * S, L.consoleD, 0.045 * S, 0.055 * S, 0.008 * S, { upAxis: '+y' }),
        matWoodDark
    ));
    consoleShelf.position.set(0, L.consoleY - 0.055 * S, consoleFrontZ - L.consoleD * 0.44);
    baseGroup.add(consoleShelf);

    // Console support cheek brackets
    const cheekPts = [[0, 0], [0.22 * S, 0], [0.22 * S, 0.08 * S], [0.08 * S, 0.24 * S], [0, 0.24 * S]];
    for (const sgn of [-1, 1]) {
        const cheek = makeMesh(
            `organ_console_bracket_${sgn > 0 ? 'l' : 'r'}`,
            makeBeveledExtrude(cheekPts, 0.05 * S, 0.008 * S, { axis: 'x', cornerRadius: 0.01 * S }),
            matWoodDark
        );
        cheek.rotation.y = Math.PI;
        cheek.position.set(sgn * (L.consoleW * 0.46), L.consoleY - 0.34 * S, L.baseD * 0.5 + 0.20 * S);
        baseGroup.add(cheek);
    }

    // Two-tier keyboard manuals (Lower Great + Upper Swell)
    const manualW = L.consoleW - 0.28 * S;
    for (let tier = 0; tier < 2; tier++) {
        const ty = L.consoleY - 0.012 * S + tier * 0.044 * S;
        const tz = consoleFrontZ - 0.09 * S - tier * 0.095 * S;
        const ivoryBed = markNamedPart(makeMesh(
            `organ_manual_ivory_${tier}`,
            makeRoundedBox(manualW, 0.024 * S, 0.11 * S, 0.005 * S, 1, 2.5),
            matIvory
        ));
        ivoryBed.position.set(0, ty, tz);
        baseGroup.add(ivoryBed);

        const sharpCount = 10;
        for (let k = 0; k < sharpCount; k++) {
            if (k === 2 || k === 6) continue;
            const kx = -manualW * 0.44 + (k / (sharpCount - 1)) * manualW * 0.88;
            const sharpKey = makeMesh(
                `organ_manual_sharp_${tier}_${k}`,
                makeRoundedBox(0.022 * S, 0.018 * S, 0.062 * S, 0.003 * S, 1, 2.5),
                matEbony
            );
            sharpKey.position.set(kx, ty + 0.016 * S, tz - 0.018 * S);
            baseGroup.add(sharpKey);
        }
    }

    // Flanking Brass Draw-Stop Knobs on left/right stop jambs
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const jamb = makeMesh(
            `organ_stop_jamb_${tag}`,
            makeRoundedBox(0.11 * S, 0.13 * S, 0.14 * S, 0.010 * S, 2, L.sm),
            matWoodDark
        );
        jamb.position.set(sgn * (L.consoleW * 0.5 - 0.065 * S), L.consoleY + 0.055 * S, L.baseD * 0.5 + 0.03 * S);
        baseGroup.add(jamb);
        for (let row = 0; row < 2; row++) {
            for (let col = 0; col < 2; col++) {
                const knob = makeMesh(
                    `organ_drawstop_${tag}_${row}_${col}`,
                    makeLatheProfile([[0, 0], [0.009 * S, 0], [0.009 * S, 0.018 * S], [0.016 * S, 0.026 * S], [0.012 * S, 0.034 * S], [0, 0.034 * S]], 8),
                    matGold
                );
                knob.rotation.x = Math.PI * 0.5;
                knob.position.set(
                    jamb.position.x + (col - 0.5) * 0.046 * S,
                    jamb.position.y + (row - 0.5) * 0.048 * S,
                    jamb.position.z + 0.062 * S
                );
                baseGroup.add(knob);
            }
        }
    }

    // Hinged Console Fallboard (lid_pivot — hinges upward -X clear of upper case)
    const lidHingeZ = L.baseD * 0.5 + 0.05 * S;
    const lidHingeY = L.consoleY + 0.095 * S;
    const lidDepth = L.consoleD * 0.56;
    const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', baseGroup, [0, lidHingeY, lidHingeZ], {
        role: 'hinge_lid', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-80, 0] }, defaultOpenRatio: openAmount
    }));
    const lidOff = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.32, 0, 0] });
    const lidLeaf = markNamedPart(makeMesh(
        'organ_console_fallboard',
        bakeConvexEdgeHighlight(makeRoundedBox(manualW + 0.06 * S, 0.026 * S, lidDepth, 0.008 * S, 2, L.sm)),
        matWood
    ));
    lidLeaf.position.set(0, 0, lidDepth * 0.5);
    const lidStrip = makeMesh(
        'organ_fallboard_trim',
        makeRoundedBox(manualW * 0.86, 0.012 * S, 0.024 * S, 0.004 * S, 1, 2.5),
        matGold
    );
    lidStrip.position.set(0, 0.016 * S, lidDepth - 0.026 * S);
    lidOff.add(lidLeaf, lidStrip);

    // Carved Music Desk with 512px Illuminated Musical Score Decal
    const deskBoard = markNamedPart(makeMesh(
        'organ_music_desk_board',
        makeRoundedBox(0.52 * S, 0.28 * S, 0.026 * S, 0.008 * S, 2, L.sm),
        matWoodDark
    ));
    deskBoard.position.set(0, L.baseH - 0.08 * S, L.baseD * 0.5 + 0.03 * S);
    deskBoard.rotation.x = -0.24;
    const deskLedge = makeMesh(
        'organ_music_desk_ledge',
        makeRoundedBox(0.54 * S, 0.024 * S, 0.05 * S, 0.006 * S, 1, 2.5),
        matGold
    );
    deskLedge.position.set(0, L.baseH - 0.205 * S, L.baseD * 0.5 + 0.068 * S);
    baseGroup.add(deskBoard, deskLedge);
    mountSurfaceDecal('organ_score_decal', deskBoard, matScoreDecal, [0.44 * S, 0.22 * S], {
        face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: baseGroup
    });

    // ---- 4. Rear Service Bay, Bellows & Outward-Swinging Rear Doors (door_l_pivot / door_r_pivot) ----
    const rearBay = markNamedPart(makeMesh(
        'organ_rear_service_bay',
        makeRecessedPanel(L.rearBayW, L.rearBayH, L.rearBayD, 0.045 * S, L.rearBayD * 0.78, 0.008 * S),
        matWoodDark
    ));
    rearBay.rotation.y = Math.PI;
    rearBay.position.set(0, plinthTopY + L.rearBayH * 0.5 + 0.08 * S, -L.baseD * 0.5 + L.rearBayD * 0.45);
    baseGroup.add(rearBay);

    // Sculpted Accordion Bellows & Wind-Trunk Ducts inside Rear Service Bay
    const bellowsBaseY = plinthTopY + 0.14 * S;
    for (let fold = 0; fold < 4; fold++) {
        const bw = L.rearBayW * 0.58 - (fold % 2) * 0.04 * S;
        const bFold = makeMesh(
            `organ_bellows_fold_${fold}`,
            makeRoundedBox(bw, 0.055 * S, 0.14 * S, 0.012 * S, 2, 2.3),
            fold === 3 ? matWood : matBellows
        );
        bFold.position.set(0, bellowsBaseY + fold * 0.052 * S, -L.baseD * 0.5 + 0.12 * S);
        baseGroup.add(bFold);
    }
    for (const sgn of [-1, 1]) {
        const duct = makeMesh(
            `organ_wind_duct_${sgn > 0 ? 'l' : 'r'}`,
            makeTaperedTube([
                [sgn * L.rearBayW * 0.18, bellowsBaseY + 0.18 * S, -L.baseD * 0.5 + 0.12 * S],
                [sgn * L.rearBayW * 0.22, L.baseH - 0.08 * S, -L.baseD * 0.5 + 0.14 * S],
                [sgn * L.rearBayW * 0.22, L.baseH + 0.06 * S, -L.baseD * 0.5 + 0.14 * S]
            ], [0.036 * S, 0.034 * S, 0.032 * S], 10, 8),
            matBronze
        );
        baseGroup.add(duct);
    }

    // Twin Rear Service Doors swinging OUTWARD toward -Z (+Y on +X hinge, -Y on -X hinge)
    const doorLeafW = L.rearBayW * 0.46;
    const doorH = L.rearBayH - 0.06 * S;
    const doorY = plinthTopY + L.rearBayH * 0.5 + 0.08 * S;
    const doorZ = -L.baseD * 0.5 - 0.012 * S;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const hingeX = sgn * (L.rearBayW * 0.46);
        const doorPivot = markNamedPart(mountPivotAtLocal(`door_${tag}_pivot`, baseGroup, [hingeX, doorY, doorZ], {
            role: 'hinge_door', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
            limitsDeg: { y: sgn > 0 ? [0, 105] : [-105, 0] }, defaultOpenRatio: openAmount
        }));
        const doorOff = makeOffsetGroup(doorPivot, `door_${tag}_offset`, { rot: [0, sgn * openAmount * 1.45, 0] });
        const doorLeaf = markNamedPart(makeMesh(
            `organ_rear_door_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(doorLeafW, doorH, 0.032 * S, 0.008 * S, 2, L.sm)),
            matWood
        ));
        doorLeaf.position.set(-sgn * doorLeafW * 0.5, 0, -0.008 * S);
        const doorInset = makeMesh(
            `organ_rear_door_panel_${tag}`,
            makeRoundedBox(doorLeafW * 0.72, doorH * 0.78, 0.016 * S, 0.006 * S, 1, 2.5),
            matWoodDark
        );
        doorInset.position.set(-sgn * doorLeafW * 0.5, 0, -0.022 * S);
        const doorHandle = makeMesh(
            `organ_rear_door_handle_${tag}`,
            makeRoundedBox(0.024 * S, 0.09 * S, 0.026 * S, 0.006 * S, 1, 2.5),
            matGold
        );
        doorHandle.position.set(-sgn * (doorLeafW - 0.055 * S), 0, -0.032 * S);
        doorOff.add(doorLeaf, doorInset, doorHandle);
    }

    // ---- 5. Cantilevered Windchest Cornice Belt, Corbels & Brass Nameplate ----
    const beltY = L.baseH + L.beltH * 0.5;
    const beltMesh = markNamedPart(makeMesh(
        'organ_windchest_belt',
        bakeConvexEdgeHighlight(makeRoundedBox(L.caseW + 0.08 * S, L.beltH, L.upperD + 0.08 * S, 0.020 * S, 2, L.sm)),
        matWoodDark
    ));
    beltMesh.position.set(0, beltY, -0.02 * S);
    const beltGoldTrim = makeMesh(
        'organ_windchest_gold_trim',
        makeRoundedBox(L.caseW + 0.11 * S, 0.032 * S, L.upperD + 0.11 * S, 0.008 * S, 1, 2.5),
        matGold
    );
    beltGoldTrim.position.set(0, L.baseH + L.beltH - 0.02 * S, -0.02 * S);
    upperGroup.add(beltMesh, beltGoldTrim);

    // 4 Carved Scroll Corbels bridging narrower base to cantilevered windchest
    const corbelPts = [[0, 0], [0.16 * S, 0], [0.16 * S, 0.06 * S], [0.09 * S, 0.16 * S], [0.04 * S, 0.28 * S], [0, 0.28 * S]];
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const corbel = makeMesh(
            `organ_scroll_corbel_${tag}`,
            makeBeveledExtrude(corbelPts, 0.09 * S, 0.010 * S, { axis: 'z', cornerRadius: 0.012 * S }),
            matWoodDark
        );
        corbel.rotation.y = sgn > 0 ? 0 : Math.PI;
        corbel.position.set(sgn * (L.baseW * 0.5 - 0.01 * S), L.baseH - 0.26 * S, 0.16 * S);
        upperGroup.add(corbel);
    }

    // Front Brass Nameplate proud of windchest belt (mountOnBounds + mountSurfaceDecal)
    const plaqueFrame = markNamedPart(makeMesh(
        'organ_plaque_frame',
        bakeConvexEdgeHighlight(makeRoundedBox(0.54 * S, 0.105 * S, 0.024 * S, 0.008 * S, 2, 2.5)),
        matGold
    ));
    mountOnBounds(plaqueFrame, beltMesh, '+z', 0.004 * S, [0, -0.005 * S, 0], upperGroup);
    mountSurfaceDecal('organ_plaque_decal', plaqueFrame, matPlaqueDecal, [0.46 * S, 0.082 * S], {
        face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: upperGroup
    });

    // ---- 6. Upper Pipe Case, Recessed Acoustic Chamber & Rear Louvers ----
    const pipeBaseY = L.baseH + L.beltH - 0.01 * S;
    const upperBackCore = markNamedPart(makeMesh(
        'organ_pipe_chamber',
        makeRecessedPanel(L.caseW, L.upperH, L.upperD, 0.11 * S, L.upperD * 0.42, 0.012 * S, { upAxis: '+z' }),
        matWood
    ));
    upperBackCore.position.set(0, pipeBaseY + L.upperH * 0.5, -0.02 * S);
    upperGroup.add(upperBackCore);

    // Rear Upper Acoustic Vent Louvers & Vertical Oak Structural Ribs (-Z Detail)
    const rearZ = -0.02 * S - L.upperD * 0.5;
    for (let r = -1; r <= 1; r++) {
        const rib = makeMesh(
            `organ_rear_rib_${r + 1}`,
            makeRoundedBox(0.085 * S, L.upperH - 0.04 * S, 0.045 * S, 0.010 * S, 1, 2.5),
            matWoodDark
        );
        rib.position.set(r * L.caseW * 0.34, pipeBaseY + L.upperH * 0.5, rearZ - 0.018 * S);
        upperGroup.add(rib);
    }
    for (let sl = 0; sl < 5; sl++) {
        const slat = makeMesh(
            `organ_rear_louver_${sl}`,
            makeRoundedBox(L.caseW * 0.62, 0.036 * S, 0.032 * S, 0.006 * S, 1, 2.5),
            matWoodDark
        );
        slat.rotation.x = 0.32;
        slat.position.set(0, pipeBaseY + 0.28 * S + sl * 0.24 * S, rearZ - 0.024 * S);
        upperGroup.add(slat);
    }

    // ---- 7. Sculpted Organ Pipe Builder (Watertight Lathe + Labium Mouth + Crown) ----
    const pipeSegs = lodSeg(12, 8);
    function addOrganPipe(name, x, y0, z, height, rPipe, matPipe) {
        const footH = Math.min(height * 0.22, 0.26 * S);
        const rToe = rPipe * 0.30;
        const mouthY = footH;
        const bodyTopY = height - 0.035 * S;
        const lathePts = [
            [0, 0],
            [rToe, 0],
            [rToe * 1.15, 0.025 * S],
            [rPipe * 1.04, mouthY],
            [rPipe * 0.96, mouthY + 0.018 * S],
            [rPipe, mouthY + 0.036 * S],
            [rPipe, bodyTopY],
            [rPipe * 1.14, height - 0.012 * S],
            [rPipe * 1.06, height],
            [0, height]
        ];
        const pipeMesh = makeMesh(name, makeLatheProfile(lathePts, pipeSegs), matPipe);
        pipeMesh.position.set(x, y0, z);
        upperGroup.add(pipeMesh);

        // Iconic sculpted organ pipe labium (mouth lip) on +Z face
        const lipH = Math.max(rPipe * 1.35, 0.038 * S);
        const lip = makeMesh(
            `${name}_mouth`,
            makeRoundedBox(rPipe * 1.18, lipH, rPipe * 0.55, 0.005 * S, 1, 2.5),
            matBronze
        );
        lip.position.set(x, y0 + mouthY + lipH * 0.42, z + rPipe * 0.78);
        upperGroup.add(lip);
    }

    const pipeFaceZ = -0.02 * S + L.upperD * 0.32;

    if (!isTriple) {
        // Compact Chapel: Single arched grand flat of 9 graduated pipes
        const count = 9;
        const spanW = L.caseW - 0.34 * S;
        for (let i = 0; i < count; i++) {
            const u = (i / (count - 1)) * 2 - 1;
            const px = u * spanW * 0.5;
            const arch = 1.0 - Math.abs(u) * 0.36;
            const pH = (L.upperH - 0.18 * S) * arch;
            const rPipe = (0.036 + (1.0 - Math.abs(u)) * 0.024) * S;
            addOrganPipe(`organ_pipe_chapel_${i}`, px, pipeBaseY + 0.01 * S, pipeFaceZ, pH, rPipe, i % 2 === 0 ? matGold : matTin);
        }
        // Horizontal gilded pipe retaining rack bar
        const rackBar = makeMesh(
            'organ_pipe_rack_bar',
            makeRoundedBox(spanW + 0.08 * S, 0.036 * S, 0.036 * S, 0.008 * S, 1, 2.5),
            matGold
        );
        rackBar.position.set(0, pipeBaseY + L.upperH * 0.46, pipeFaceZ + 0.048 * S);
        upperGroup.add(rackBar);
    } else {
        // Baroque 3-Tower Facade: Central Semi-Circular Bass Tower + 2 Side Towers + 2 Recessed Flats
        const centerTowerW = L.caseW * 0.28;
        const sideTowerX = L.caseW * 0.38;
        const flatCenterX = L.caseW * 0.205;

        // Tower semi-circular projecting wooden corbel pedestals
        const towerConfigs = [
            { tag: 'center', x: 0, rPed: centerTowerW * 0.52, zOff: 0.15 * S, hScale: isGrand ? 1.12 : 1.04, count: 5 },
            { tag: 'left', x: sideTowerX, rPed: L.caseW * 0.115, zOff: 0.11 * S, hScale: 0.96, count: 3 },
            { tag: 'right', x: -sideTowerX, rPed: L.caseW * 0.115, zOff: 0.11 * S, hScale: 0.96, count: 3 }
        ];

        for (const tc of towerConfigs) {
            const pedGeo = makeLatheProfile([
                [0, 0], [tc.rPed * 0.45, 0], [tc.rPed * 0.78, 0.07 * S],
                [tc.rPed, 0.14 * S], [tc.rPed * 1.06, 0.18 * S], [0, 0.18 * S]
            ], 12);
            const ped = markNamedPart(makeMesh(`organ_tower_base_${tc.tag}`, pedGeo, matWoodDark));
            ped.position.set(tc.x, L.baseH - 0.03 * S, pipeFaceZ + tc.zOff * 0.55);
            upperGroup.add(ped);

            // Tower pipes arranged in a proud convex arc
            for (let i = 0; i < tc.count; i++) {
                const u = tc.count === 1 ? 0 : (i / (tc.count - 1)) * 2 - 1;
                const ang = u * 0.95;
                const px = tc.x + Math.sin(ang) * tc.rPed * 0.74;
                const pz = pipeFaceZ + tc.zOff * 0.55 + Math.cos(ang) * tc.rPed * 0.62;
                const pH = (L.upperH - 0.10 * S) * tc.hScale * (1.0 - Math.abs(u) * 0.14);
                const rPipe = (tc.tag === 'center' ? 0.048 : 0.040) * S * (1.0 - Math.abs(u) * 0.16);
                addOrganPipe(`organ_pipe_${tc.tag}_${i}`, px, pipeBaseY + 0.01 * S, pz, pH, rPipe, matGold);
            }

            // Curved tower crown cap + Gothic spire finial
            const crownY = pipeBaseY + (L.upperH - 0.06 * S) * tc.hScale;
            const crownCap = markNamedPart(makeMesh(
                `organ_tower_crown_${tc.tag}`,
                makeLatheProfile([
                    [0, 0], [tc.rPed * 0.96, 0], [tc.rPed * 1.14, 0.06 * S],
                    [tc.rPed * 1.18, 0.12 * S], [tc.rPed * 0.85, 0.17 * S], [0, 0.19 * S]
                ], 12),
                matWoodDark
            ));
            crownCap.position.set(tc.x, crownY, pipeFaceZ + tc.zOff * 0.55);
            upperGroup.add(crownCap);

            const finialH = (tc.tag === 'center' ? 0.34 : 0.25) * S * (isGrand ? 1.18 : 1.0);
            const finial = makeMesh(
                `organ_tower_finial_${tc.tag}`,
                makeLatheProfile([
                    [0, 0], [0.052 * S, 0], [0.036 * S, finialH * 0.25],
                    [0.056 * S, finialH * 0.44], [0.022 * S, finialH * 0.65],
                    [0.032 * S, finialH * 0.78], [0.008 * S, finialH], [0, finialH]
                ], 10),
                matGold
            );
            finial.position.set(tc.x, crownY + 0.17 * S, pipeFaceZ + tc.zOff * 0.55);
            upperGroup.add(finial);
        }

        // Two Intermediate Recessed Flats (5 slender burnished tin pipes per side)
        const flatSpan = L.caseW * 0.19;
        for (const sgn of [-1, 1]) {
            const sideTag = sgn > 0 ? 'l' : 'r';
            for (let i = 0; i < 5; i++) {
                const u = (i / 4) * 2 - 1;
                const px = sgn * flatCenterX + u * flatSpan * 0.44;
                const pH = (L.upperH - 0.24 * S) * (0.78 + (1.0 - Math.abs(u)) * 0.14);
                const rPipe = 0.024 * S;
                addOrganPipe(`organ_pipe_flat_${sideTag}_${i}`, px, pipeBaseY + 0.01 * S, pipeFaceZ - 0.02 * S, pH, rPipe, matTin);
            }
            const flatRack = makeMesh(
                `organ_flat_rack_${sideTag}`,
                makeRoundedBox(flatSpan + 0.04 * S, 0.032 * S, 0.032 * S, 0.006 * S, 1, 2.5),
                matGold
            );
            flatRack.position.set(sgn * flatCenterX, pipeBaseY + L.upperH * 0.44, pipeFaceZ + 0.015 * S);
            upperGroup.add(flatRack);

            // Grand Cathedral upper clerestory miniature pipe rank above flats
            if (isGrand) {
                const transom = makeMesh(
                    `organ_clerestory_transom_${sideTag}`,
                    makeRoundedBox(flatSpan + 0.06 * S, 0.048 * S, 0.08 * S, 0.008 * S, 1, 2.5),
                    matWoodDark
                );
                transom.position.set(sgn * flatCenterX, pipeBaseY + L.upperH * 0.62, pipeFaceZ - 0.01 * S);
                upperGroup.add(transom);
                for (let j = 0; j < 3; j++) {
                    const u2 = (j - 1) * 0.55;
                    const qx = sgn * flatCenterX + u2 * flatSpan * 0.42;
                    addOrganPipe(`organ_pipe_upper_${sideTag}_${j}`, qx, pipeBaseY + L.upperH * 0.64, pipeFaceZ + 0.01 * S, 0.40 * S * (1.0 - Math.abs(u2) * 0.18), 0.019 * S, matGold);
                }
            }
        }

        // Grand Cathedral Projecting Fanfare Trompette-en-Chamade Horns
        if (isGrand) {
            for (let c = -2; c <= 2; c++) {
                const angY = c * 0.16;
                const hornLen = (0.34 - Math.abs(c) * 0.03) * S;
                const horn = makeMesh(
                    `organ_chamade_horn_${c + 2}`,
                    makeLatheProfile([
                        [0, 0], [0.014 * S, 0], [0.020 * S, hornLen * 0.55],
                        [0.044 * S, hornLen - 0.015 * S], [0.048 * S, hornLen], [0, hornLen]
                    ], 10),
                    matGold
                );
                horn.rotation.set(Math.PI * 0.5 + 0.08, 0, -angY);
                horn.position.set(c * 0.11 * S, L.baseH + L.beltH * 0.72, pipeFaceZ + 0.12 * S);
                upperGroup.add(horn);
            }
        }
    }

    // ---- 8. Upper Crown Cornice, Gilded Pipe-Shade Arch & Top-Down Soundboard ----
    const crownTopY = pipeBaseY + L.upperH;
    const crownTier1 = markNamedPart(makeMesh(
        'organ_crown_cornice',
        bakeConvexEdgeHighlight(makeRoundedBox(L.caseW + 0.12 * S, L.corniceH, L.upperD + 0.12 * S, 0.018 * S, 2, L.sm)),
        matWoodDark
    ));
    crownTier1.position.set(0, crownTopY + L.corniceH * 0.5 - 0.01 * S, -0.02 * S);
    const crownTier2 = makeMesh(
        'organ_crown_cap',
        makeRoundedBox(L.caseW + 0.02 * S, 0.045 * S, L.upperD + 0.02 * S, 0.012 * S, 2, L.sm),
        matWood
    );
    crownTier2.position.set(0, crownTopY + L.corniceH + 0.012 * S, -0.02 * S);
    upperGroup.add(crownTier1, crownTier2);

    // Top-Down Detail: Acoustic Soundboard Frame & Brass Tie-Rods
    for (let b = -1; b <= 1; b++) {
        const beam = makeMesh(
            `organ_top_tie_beam_${b + 1}`,
            makeRoundedBox(0.055 * S, 0.036 * S, L.upperD * 0.82, 0.008 * S, 1, 2.5),
            matGold
        );
        beam.position.set(b * L.caseW * 0.30, crownTopY + L.corniceH + 0.042 * S, -0.02 * S);
        upperGroup.add(beam);
    }

    // Ornate Gilded Pipe-Shade Crest under Crown Cornice
    const shadePts = [
        [-L.caseW * 0.44, 0], [L.caseW * 0.44, 0], [L.caseW * 0.44, -0.10 * S],
        [L.caseW * 0.22, -0.18 * S], [0, -0.08 * S], [-L.caseW * 0.22, -0.18 * S], [-L.caseW * 0.44, -0.10 * S]
    ];
    const pipeShade = makeMesh(
        'organ_gilded_pipe_shade',
        makeBeveledExtrude(shadePts, 0.032 * S, 0.006 * S, { axis: 'z', cornerRadius: 0.010 * S }),
        matGold
    );
    pipeShade.position.set(0, crownTopY - 0.005 * S, pipeFaceZ + 0.02 * S);
    upperGroup.add(pipeShade);

    // ---- 9. Flanking Brass Lantern Sconces (Localized Night Emissive Accent) ----
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const sx = sgn * (L.caseW * 0.5 - 0.03 * S);
        const sy = pipeBaseY + 0.34 * S;
        const sz = pipeFaceZ + 0.04 * S;

        const wallPlate = makeMesh(
            `organ_sconce_plate_${tag}`,
            makeRoundedBox(0.068 * S, 0.14 * S, 0.024 * S, 0.010 * S, 1, 2.5),
            matGold
        );
        wallPlate.position.set(sx, sy, sz);
        const arm = makeMesh(
            `organ_sconce_arm_${tag}`,
            makeTaperedTube([
                [sx, sy - 0.02 * S, sz],
                [sx + sgn * 0.05 * S, sy - 0.05 * S, sz + 0.09 * S],
                [sx + sgn * 0.07 * S, sy + 0.03 * S, sz + 0.15 * S]
            ], [0.013 * S, 0.010 * S, 0.012 * S], 10, 8),
            matGold
        );
        const lx = sx + sgn * 0.07 * S;
        const ly = sy + 0.03 * S;
        const lz = sz + 0.15 * S;
        const cup = makeMesh(
            `organ_sconce_cup_${tag}`,
            makeLatheProfile([[0, 0], [0.018 * S, 0], [0.042 * S, 0.032 * S], [0.036 * S, 0.042 * S], [0, 0.042 * S]], 10),
            matGold
        );
        cup.position.set(lx, ly, lz);
        const flame = makeMesh(
            `organ_sconce_flame_${tag}`,
            makeLatheProfile([[0, 0], [0.018 * S, 0.015 * S], [0.022 * S, 0.048 * S], [0.010 * S, 0.088 * S], [0, 0.105 * S]], 8),
            matGlow,
            false
        );
        flame.position.set(lx, ly + 0.036 * S, lz);
        const globe = makeMesh(
            `organ_sconce_globe_${tag}`,
            makeLatheProfile([[0, 0], [0.036 * S, 0], [0.052 * S, 0.06 * S], [0.046 * S, 0.13 * S], [0.028 * S, 0.16 * S], [0, 0.16 * S]], 10),
            matGlass,
            false
        );
        globe.position.set(lx, ly + 0.034 * S, lz);
        upperGroup.add(wallPlate, arm, cup, flame, globe);
    }

    // ---- 10. Sockets & Analytical Colliders ----
    addSocket('tabletop_center', animGroup, [0, L.consoleY, consoleFrontZ - 0.10 * S], [0, 0, 0], {
        accepts: ['prop_small', 'pickup']
    });
    addSocket('interior_socket', drawerOff, [0, -0.015 * S, -L.drawerD * 0.45], [0, 0, 0], {
        accepts: ['pickup', 'prop_small']
    });
    addSocket('top_stack', lidOff, [0, 0.018 * S, lidDepth * 0.5], [0, 0, 0], {
        accepts: ['prop_small', 'pickup']
    });

    addAutoCollider(baseGroup, { name: 'col_organ_base', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(upperGroup, { name: 'col_organ_upper', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {}
    });
}