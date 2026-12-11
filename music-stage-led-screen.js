// Asset: music_stage_led_screen | Pack: music_stage | OpenPoly3D V1.0 Recipe
export const meta = {
    id: 'music_stage_led_screen',
    name: 'Music Stage LED Screen',
    pack: 'music_stage',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.2, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['stage_led_wall', 'openable_service_bay', 'openable_drawer', 'surface_placement'],
    sceneTags: ['music_stage', 'concert', 'led_screen', 'truss', 'av_rig', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'festival_obsidian', options: ['festival_obsidian', 'tour_titanium', 'neon_synth'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        screenWidth: { type: 'number', group: 'proportion', default: 3.20, min: 2.20, max: 4.20, step: 0.25 },
        hasSideWings: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.80, max: 1.20, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Festival Mainstage Wall', values: { colorway: 'festival_obsidian', accentColor: '', screenWidth: 3.20, hasSideWings: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Club Compact LED Rig', values: { colorway: 'tour_titanium', accentColor: '', screenWidth: 2.20, hasSideWings: false, openAmount: 0.0, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Arena Wide Wing Wall', values: { colorway: 'neon_synth', accentColor: '', screenWidth: 4.20, hasSideWings: true, openAmount: 0.6, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Live Concert Night Mode', values: { colorway: 'festival_obsidian', accentColor: '#00E5FF', screenWidth: 3.45, hasSideWings: true, openAmount: 0.4, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Service Maintenance Rig', values: { colorway: 'tour_titanium', accentColor: '#FF3B6B', screenWidth: 3.70, hasSideWings: false, openAmount: 0.8, nightMode: false, scale: 0.95 } }
    },
    relatedAssets: ['music_stage_dj_booth', 'music_stage_line_array_speaker', 'music_stage_truss_arch', 'music_stage_moving_head_light'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeGroup, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['festival_obsidian', 'tour_titanium', 'neon_synth'], 'festival_obsidian');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const screenWidth = clamp(options.screenWidth, 2.20, 4.20, 3.20);
    const hasSideWings = options.hasSideWings !== undefined ? Boolean(options.hasSideWings) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.80, 1.20, 1.0);

    setAppliedOptions({ colorway, accentColor, screenWidth, hasSideWings, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        festival_obsidian: { body: '#272C36', deck: '#1E222A', truss: '#B8C4D0', dark: '#363D4A', accent: '#00E5FF', glow: '#00E5FF', trim: '#FF9E2C' },
        tour_titanium: { body: '#464E5C', deck: '#2A2F38', truss: '#CED7E0', dark: '#2E343E', accent: '#FF9E2C', glow: '#FF9E2C', trim: '#00E5FF' },
        neon_synth: { body: '#262138', deck: '#1A1626', truss: '#AEB8C8', dark: '#38304C', accent: '#FF3B6B', glow: '#FF3B6B', trim: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.festival_obsidian;
    const glowHex = resolveHex(accentColor, pal.glow);

    const screenW = screenWidth * S;
    const screenH = clamp(screenWidth * 0.56, 1.45, 2.25, 1.80) * S;
    const baseH = 0.36 * S;
    const baseD = 0.96 * S;
    const footH = 0.055 * S;
    const plinthW = screenW + 0.44 * S;
    const cabD = 0.24 * S;
    const bezelW = 0.075 * S;
    const trussW = 0.22 * S;
    const towerX = screenW * 0.5 + trussW * 0.5 + 0.03 * S;
    const screenBotY = footH + baseH + 0.20 * S;
    const screenTopY = screenBotY + screenH;
    const headerH = 0.22 * S;
    const trussTopY = screenTopY + 0.14 * S + headerH * 0.5;
    const bayW = Math.min(screenW * 0.56, 1.60 * S);
    const bayH = Math.min(screenH * 0.58, 1.02 * S);
    const bayD = 0.22 * S;
    const bayY = screenBotY + screenH * 0.46;
    const bayCenterZ = -cabD * 0.5 - bayD * 0.5 + 0.015 * S;
    const bayRearZ = bayCenterZ - bayD * 0.5;
    const drawerW = Math.min(screenW * 0.34, 0.92 * S);
    const drawerH = 0.16 * S;
    const drawerD = 0.46 * S;
    const drawerStroke = 0.28 * S;
    const wingW = 0.72 * S;
    const wingH = screenH * 0.78;
    const wingD = 0.16 * S;

    const L = strictLayout({
        S, screenW, screenH, baseH, baseD, footH, plinthW, cabD, bezelW,
        trussW, towerX, screenBotY, screenTopY, headerH, trussTopY,
        bayW, bayH, bayD, bayY, bayCenterZ, bayRearZ,
        drawerW, drawerH, drawerD, drawerStroke, wingW, wingH, wingD,
        smooth: roleProfile.smoothness || 2.45
    });

    const matBody = makeMat('mat_cabinet_body', 'primary_surface', {
        color: pal.body, roughness: 0.56, metalness: 0.28, hdrMetalness: 0.62,
        microTexture: true, microKind: 'panel_lines'
    });
    const matDeck = makeMat('mat_plinth_deck', 'secondary_trim', {
        color: pal.deck, roughness: 0.88, metalness: 0.02,
        microTexture: true, microKind: 'rubber'
    });
    const matTruss = makeMat('mat_truss_alu', 'metal_hardware', {
        color: pal.truss, roughness: 0.25, metalness: 0.56, hdrMetalness: 0.90
    });
    const matDark = makeMat('mat_hardware_dark', 'metal_hardware', {
        color: pal.dark, roughness: 0.36, metalness: 0.50, hdrMetalness: 0.82
    });
    const matAccent = makeMat('mat_accent_trim', 'cloth_accent', {
        color: pal.accent, roughness: 0.38, metalness: 0.22
    });
    const matGlow = makeMat('mat_led_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matScreenMain = makeCanvasDecal('mat_screen_main', (ctx, w, h) => {
        ctx.fillStyle = '#090C14';
        ctx.fillRect(0, 0, w, h);

        ctx.strokeStyle = 'rgba(255,255,255,0.08)';
        ctx.lineWidth = 2;
        for (let i = 1; i < 6; i++) {
            const gx = (w / 6) * i;
            ctx.beginPath(); ctx.moveTo(gx, 0); ctx.lineTo(gx, h); ctx.stroke();
        }
        for (let j = 1; j < 4; j++) {
            const gy = (h / 4) * j;
            ctx.beginPath(); ctx.moveTo(0, gy); ctx.lineTo(w, gy); ctx.stroke();
        }

        const grad = ctx.createLinearGradient(0, h * 0.22, w, h * 0.85);
        grad.addColorStop(0, '#00E5FF');
        grad.addColorStop(0.5, '#FF3B6B');
        grad.addColorStop(1, '#FF9E2C');

        const barCount = 24;
        const padX = 28;
        const barSlot = (w - padX * 2) / barCount;
        const barW = barSlot * 0.64;
        for (let i = 0; i < barCount; i++) {
            const t = i / (barCount - 1);
            const env = Math.sin(t * Math.PI) * 0.72 + Math.abs(Math.sin(i * 1.45)) * 0.28;
            const bh = Math.max(18, env * (h * 0.56));
            const bx = padX + i * barSlot + (barSlot - barW) * 0.5;
            const by = h - 30 - bh;
            ctx.fillStyle = grad;
            ctx.fillRect(bx, by, barW, bh);
            ctx.fillStyle = '#EEF6FF';
            ctx.fillRect(bx, by - 7, barW, 4);
        }

        ctx.strokeStyle = '#00E5FF';
        ctx.lineWidth = 3;
        ctx.beginPath();
        for (let x = 24; x <= w - 24; x += 8) {
            const u = (x - 24) / (w - 48);
            const wy = h * 0.28 + Math.sin(u * Math.PI * 6) * 16 * Math.sin(u * Math.PI);
            if (x === 24) ctx.moveTo(x, wy);
            else ctx.lineTo(x, wy);
        }
        ctx.stroke();

        ctx.fillStyle = '#00E5FF';
        ctx.fillRect(24, 18, 12, 12);
        ctx.fillStyle = '#EEF6FF';
        ctx.font = 'bold 20px sans-serif';
        ctx.fillText('LIVE MAINSTAGE // 128 BPM', 46, 31, w - 180);
        ctx.fillStyle = '#FF9E2C';
        ctx.font = 'bold 16px sans-serif';
        ctx.fillText('CH-01 SYNC', w - 122, 30, 100);
    }, {
        width: 512, height: 256, transparent: false, roughness: 0.14, metalness: 0.06,
        emissive: '#FFFFFF', emissiveIntensity: nightMode ? 1.05 : 0.32,
        dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.32,
        nightEmissive: '#FFFFFF', nightEmissiveIntensity: 1.05
    });

    const matScreenWing = makeCanvasDecal('mat_screen_wing', (ctx, w, h) => {
        ctx.fillStyle = '#0B0F19';
        ctx.fillRect(0, 0, w, h);
        const rows = 14;
        const pad = 18;
        const rowH = (h - pad * 2) / rows;
        for (let r = 0; r < rows; r++) {
            const frac = 0.25 + 0.65 * Math.abs(Math.sin(r * 0.9 + 0.6));
            ctx.fillStyle = r % 3 === 0 ? '#FF3B6B' : (r % 2 === 0 ? '#00E5FF' : '#FF9E2C');
            ctx.fillRect(pad, pad + r * rowH + 4, (w - pad * 2) * frac, rowH * 0.58);
        }
        ctx.fillStyle = '#EEF6FF';
        ctx.font = 'bold 18px sans-serif';
        ctx.fillText('IMAG-L/R', 18, h - 14, w - 36);
    }, {
        width: 256, height: 512, transparent: false, roughness: 0.14, metalness: 0.06,
        emissive: '#FFFFFF', emissiveIntensity: nightMode ? 0.95 : 0.28,
        dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.28,
        nightEmissive: '#FFFFFF', nightEmissiveIntensity: 0.95
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.festival_obsidian;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_cabinet_body) matByName.mat_cabinet_body.color.set(p.body);
        if (matByName.mat_plinth_deck) matByName.mat_plinth_deck.color.set(p.deck);
        if (matByName.mat_truss_alu) matByName.mat_truss_alu.color.set(p.truss);
        if (matByName.mat_hardware_dark) matByName.mat_hardware_dark.color.set(p.dark);
        if (matByName.mat_accent_trim) matByName.mat_accent_trim.color.set(g);
        if (matByName.mat_led_glow) {
            matByName.mat_led_glow.color.set(g);
            setDayEmissive(matByName.mat_led_glow, g, 0.30);
            setNightEmissive(matByName.mat_led_glow, g, 1.55);
        }
    });

    // 1. Ground-Support Stage Plinth, Outriggers & Leveling Feet
    const plinthGroup = makeGroup('stage_plinth_group');
    animGroup.add(plinthGroup);

    const plinthBase = markNamedPart(makeMesh('stage_plinth_base', bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.baseH, L.baseD, 0.026 * S, 2, L.smooth)), matBody));
    plinthBase.position.set(0, L.footH + L.baseH * 0.5, 0);
    const plinthDeckCap = makeMesh('stage_plinth_cap', makeRoundedBox(L.plinthW - 0.06 * S, 0.032 * S, L.baseD - 0.06 * S, 0.010 * S, 2, L.smooth), matDeck);
    plinthDeckCap.position.set(0, L.footH + L.baseH + 0.012 * S, 0);
    const frontBumper = makeMesh('stage_front_bumper', bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW - 0.14 * S, 0.055 * S, 0.045 * S, 0.012 * S, 2, 2.5)), matAccent);
    frontBumper.position.set(0, L.footH + L.baseH - 0.045 * S, L.baseD * 0.5 + 0.014 * S);
    plinthGroup.add(plinthBase, plinthDeckCap, frontBumper);

    const footGeo = makeLatheProfile([[0, 0], [0.068 * S, 0], [0.062 * S, L.footH * 0.65], [0.042 * S, L.footH + 0.018 * S], [0, L.footH + 0.018 * S]], 10);
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const ox = sx * L.towerX;
        const outrigger = markNamedPart(makeMesh(`outrigger_beam_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.11 * S, L.baseD + 0.42 * S, 0.016 * S, 2, L.smooth)), matDark));
        outrigger.position.set(ox, L.footH + 0.06 * S, -0.06 * S);
        plinthGroup.add(outrigger);

        for (const sz of [-1, 1]) {
            const fz = sz * (L.baseD * 0.5 + 0.14 * S) - 0.06 * S;
            const foot = makeMesh(`plinth_foot_${tag}_${sz > 0 ? 'f' : 'b'}`, footGeo, matDeck);
            foot.position.set(ox, 0, fz);
            plinthGroup.add(foot);
        }
        makeStrutBetween(`rear_stabilizer_brace_${tag}`, [ox, L.footH + 0.09 * S, -L.baseD * 0.5 - 0.16 * S], [ox, L.screenBotY + L.screenH * 0.42, -L.trussW * 0.42], 0.026 * S, matTruss, { parent: animGroup, embed: 0.02 * S });
    }
    footGeo.dispose();

    // Front Plinth Slide-Out FOH Patch & Signal Drawer (prismatic_slide)
    const drawerY = L.footH + L.baseH * 0.44;
    const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_foh_pivot', animGroup, [0, drawerY, L.baseD * 0.5 - 0.02 * S], {
        role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [0, L.drawerStroke] }, defaultOpenRatio: openAmount
    }));
    const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_foh_offset', { pos: [0, 0, openAmount * L.drawerStroke] });
    const drawerTray = markNamedPart(makeMesh('foh_drawer_tray', makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.020 * S, L.drawerH * 0.72, 0.006 * S, { upAxis: '+y' }), matDark));
    drawerTray.position.set(0, 0, -L.drawerD * 0.5);
    const drawerFace = makeMesh('foh_drawer_face', bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.024 * S, L.drawerH + 0.014 * S, 0.026 * S, 0.008 * S, 2, 2.5)), matBody);
    drawerFace.position.set(0, 0, 0.010 * S);
    const drawerHandle = makeMesh('foh_drawer_handle', bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.024 * S, 0.026 * S, 0.006 * S, 1, 2.6)), matTruss);
    drawerHandle.position.set(0, 0, 0.028 * S);
    const drawerMixer = makeMesh('foh_patch_module', makeRoundedBox(L.drawerW * 0.72, 0.036 * S, L.drawerD * 0.62, 0.006 * S, 1, 2.5), matDeck);
    drawerMixer.position.set(0, -0.025 * S, -L.drawerD * 0.48);
    drawerOff.add(drawerTray, drawerFace, drawerHandle, drawerMixer);

    // 2. Twin Vertical Box-Truss Towers, Overhead Header Truss & Stage Wash Lamps
    const rChord = 0.022 * S;
    const rWeb = 0.011 * S;
    const tHalf = L.trussW * 0.42;
    const tBotY = L.footH + L.baseH - 0.02 * S;
    const tTopY = L.trussTopY + L.headerH * 0.45;
    const baySteps = 6;

    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const cx = sx * L.towerX;
        const basePlate = markNamedPart(makeMesh(`truss_baseplate_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(L.trussW + 0.08 * S, 0.045 * S, L.trussW + 0.08 * S, 0.010 * S, 2, 2.5)), matDark));
        basePlate.position.set(cx, L.footH + L.baseH + 0.02 * S, 0);
        animGroup.add(basePlate);

        for (const dx of [-tHalf, tHalf]) {
            for (const dz of [-tHalf, tHalf]) {
                makeStrutBetween(`truss_${tag}_chord_${dx > 0 ? 'p' : 'n'}_${dz > 0 ? 'f' : 'b'}`, [cx + dx, tBotY, dz], [cx + dx, tTopY, dz], rChord, matTruss, { parent: animGroup, embed: 0.012 * S, radialSeg: 7 });
            }
        }
        for (let b = 0; b < baySteps; b++) {
            const y0 = tBotY + (tTopY - tBotY) * (b / baySteps);
            const y1 = tBotY + (tTopY - tBotY) * ((b + 1) / baySteps);
            const flip = b % 2 === 0 ? 1 : -1;
            makeStrutBetween(`truss_${tag}_diag_f_${b}`, [cx - flip * tHalf, y0, tHalf], [cx + flip * tHalf, y1, tHalf], rWeb, matTruss, { parent: animGroup, embed: 0.01 * S, radialSeg: 6 });
            makeStrutBetween(`truss_${tag}_diag_b_${b}`, [cx + flip * tHalf, y0, -tHalf], [cx - flip * tHalf, y1, -tHalf], rWeb, matTruss, { parent: animGroup, embed: 0.01 * S, radialSeg: 6 });
        }
    }

    const headerSpan = L.towerX * 2 + L.trussW;
    const hHalfY = L.headerH * 0.40;
    for (const dy of [-hHalfY, hHalfY]) {
        for (const dz of [-tHalf, tHalf]) {
            makeStrutBetween(`header_chord_${dy > 0 ? 't' : 'b'}_${dz > 0 ? 'f' : 'b'}`, [-headerSpan * 0.5, L.trussTopY + dy, dz], [headerSpan * 0.5, L.trussTopY + dy, dz], rChord, matTruss, { parent: animGroup, embed: 0.012 * S, radialSeg: 7 });
        }
    }
    const headerBays = 7;
    for (let i = 0; i < headerBays; i++) {
        const x0 = -L.towerX + (L.towerX * 2) * (i / headerBays);
        const x1 = -L.towerX + (L.towerX * 2) * ((i + 1) / headerBays);
        const flip = i % 2 === 0 ? 1 : -1;
        makeStrutBetween(`header_web_f_${i}`, [x0, L.trussTopY - flip * hHalfY, tHalf], [x1, L.trussTopY + flip * hHalfY, tHalf], rWeb, matTruss, { parent: animGroup, embed: 0.01 * S, radialSeg: 6 });
        makeStrutBetween(`header_web_b_${i}`, [x0, L.trussTopY + flip * hHalfY, -tHalf], [x1, L.trussTopY - flip * hHalfY, -tHalf], rWeb, matTruss, { parent: animGroup, embed: 0.01 * S, radialSeg: 6 });
    }

    // Twin Chain-Hoist Motors on Header Truss Top (Top-Down & Silhouette Detail)
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const hx = sx * (L.screenW * 0.32);
        const hoist = markNamedPart(makeMesh(`hoist_motor_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.16 * S, 0.20 * S, 0.022 * S, 2, L.smooth)), matDark));
        hoist.position.set(hx, L.trussTopY + hHalfY + 0.08 * S, 0);
        const hoistStripe = makeMesh(`hoist_stripe_${tag}`, makeRoundedBox(0.248 * S, 0.032 * S, 0.09 * S, 0.008 * S, 1, 2.5), matAccent);
        hoistStripe.position.set(hx, L.trussTopY + hHalfY + 0.08 * S, 0);
        animGroup.add(hoist, hoistStripe);
    }

    // 4 Stage Wash Lamps along Header Truss Front
    const lampLensGeo = makeLatheProfile([[0, 0], [0.052 * S, 0], [0.052 * S, 0.018 * S], [0, 0.018 * S]], 10);
    for (let i = 0; i < 4; i++) {
        const lx = (-0.36 + i * 0.24) * L.screenW;
        const lampY = L.trussTopY - hHalfY - 0.055 * S;
        const lampZ = tHalf + 0.085 * S;
        makeStrutBetween(`lamp_yoke_${i}`, [lx, L.trussTopY - hHalfY + 0.01 * S, tHalf], [lx, lampY, lampZ - 0.02 * S], 0.014 * S, matDark, { parent: animGroup });
        const lampBody = makeMesh(`stage_lamp_${i}`, bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.12 * S, 0.15 * S, 0.020 * S, 2, 2.4)), matBody);
        lampBody.position.set(lx, lampY, lampZ);
        lampBody.rotation.x = 0.24;
        const lampLens = makeMesh(`stage_lamp_lens_${i}`, lampLensGeo, matGlow, false);
        lampLens.position.set(lx, lampY - 0.016 * S, lampZ + 0.072 * S);
        lampLens.rotation.x = Math.PI * 0.5 + 0.24;
        animGroup.add(lampBody, lampLens);
    }
    lampLensGeo.dispose();

    // 3. Hero Main LED Screen Cabinet & 512px Live Stage Graphic
    const screenCenterY = L.screenBotY + L.screenH * 0.5;
    const ledCabinet = markNamedPart(makeMesh('led_main_cabinet', makeRecessedPanel(L.screenW, L.screenH, L.cabD, L.bezelW, 0.042 * S, 0.012 * S, { upAxis: '+z' }), matBody));
    ledCabinet.position.set(0, screenCenterY, 0);
    animGroup.add(ledCabinet);

    const innerScreenW = L.screenW - L.bezelW * 2 - 0.016 * S;
    const innerScreenH = L.screenH - L.bezelW * 2 - 0.016 * S;
    const screenPlate = markNamedPart(makeMesh('led_screen_plate', makeRoundedBox(innerScreenW, innerScreenH, 0.020 * S, 0.004 * S, 1, 2.6), matDeck));
    screenPlate.position.set(0, screenCenterY, L.cabD * 0.5 - 0.026 * S);
    animGroup.add(screenPlate);
    mountSurfaceDecal('led_main_display_decal', screenPlate, matScreenMain, [innerScreenW * 0.99, innerScreenH * 0.99], { face: '+z', surfaceOffset: 0.0045 });

    // Mounting Clamps & Suspension Brackets connecting LED Cabinet to Truss Towers & Header
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        for (const yf of [0.22, 0.78]) {
            const cy = L.screenBotY + L.screenH * yf;
            makeStrutBetween(`cab_clamp_${tag}_${yf > 0.5 ? 'top' : 'bot'}`, [sx * (L.screenW * 0.5 - 0.02 * S), cy, 0], [sx * L.towerX, cy, 0], 0.028 * S, matDark, { parent: animGroup, embed: 0.02 * S });
        }
        makeStrutBetween(`cab_hang_bar_${tag}`, [sx * (L.screenW * 0.34), L.screenTopY - 0.02 * S, 0], [sx * (L.screenW * 0.34), L.trussTopY - hHalfY + 0.02 * S, 0], 0.022 * S, matTruss, { parent: animGroup, embed: 0.02 * S });
        makeStrutBetween(`cab_base_support_${tag}`, [sx * (L.screenW * 0.34), L.footH + L.baseH - 0.01 * S, 0], [sx * (L.screenW * 0.34), L.screenBotY + 0.02 * S, 0], 0.030 * S, matDark, { parent: animGroup, embed: 0.02 * S });
    }

    // 4. Recessed Rear Service Bay (-Z Face) & Outward-Swinging Service Doors
    const rearBay = markNamedPart(makeMesh('rear_service_bay', makeRecessedPanel(L.bayW, L.bayH, L.bayD, 0.046 * S, L.bayD * 0.74, 0.008 * S, { upAxis: '-z' }), matDark));
    rearBay.position.set(0, L.bayY, L.bayCenterZ);
    animGroup.add(rearBay);

    const procTop = makeMesh('rear_video_processor', makeRoundedBox(L.bayW * 0.76, L.bayH * 0.24, 0.08 * S, 0.008 * S, 1, 2.5), matBody);
    procTop.position.set(0, L.bayY + L.bayH * 0.18, L.bayCenterZ + 0.015 * S);
    const procPsu = makeMesh('rear_power_supply', makeRoundedBox(L.bayW * 0.76, L.bayH * 0.28, 0.08 * S, 0.008 * S, 1, 2.5), matTruss);
    procPsu.position.set(0, L.bayY - L.bayH * 0.18, L.bayCenterZ + 0.015 * S);
    const rearStatusLed = makeMesh('rear_status_led', makeRoundedBox(0.14 * S, 0.022 * S, 0.020 * S, 0.005 * S, 1, 2.5), matGlow, false);
    rearStatusLed.position.set(L.bayW * 0.22, L.bayY + L.bayH * 0.18, L.bayCenterZ - 0.032 * S);
    animGroup.add(procTop, procPsu, rearStatusLed);

    // Armored Power & Signal Umbilical Cables dropping into Plinth
    for (const cxOff of [-0.14 * S, 0.14 * S]) {
        const cableGeo = makeTaperedTube([
            [cxOff, L.bayY - L.bayH * 0.44, L.bayCenterZ + 0.02 * S],
            [cxOff * 1.15, L.screenBotY - 0.04 * S, L.bayCenterZ - 0.06 * S],
            [cxOff * 1.25, L.footH + L.baseH - 0.02 * S, -L.baseD * 0.22]
        ], 0.020 * S, 12, 7);
        animGroup.add(makeMesh(`rear_umbilical_cable_${cxOff > 0 ? 'l' : 'r'}`, cableGeo, matDeck));
    }

    // Outward-Swinging Rear Doors (-Z face: +X hinge rotates -Y to open toward -Z; -X hinge rotates +Y to open toward -Z)
    const doorW = (L.bayW - 0.075 * S) * 0.5;
    const doorH = L.bayH - 0.075 * S;
    const doorThick = 0.026 * S;
    const openRad = openAmount * (95 * Math.PI / 180);

    const doorLPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [L.bayW * 0.5 - 0.032 * S, L.bayY, L.bayRearZ - 0.004 * S], {
        role: 'door_hinge', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-105, 0] }, defaultOpenRatio: openAmount
    }));
    const doorLOff = makeOffsetGroup(doorLPivot, 'door_l_offset', { rot: [0, -openRad, 0] });
    const doorLPanel = markNamedPart(makeMesh('rear_door_l', bakeConvexEdgeHighlight(makeRoundedBox(doorW, doorH, doorThick, 0.008 * S, 2, 2.5)), matBody));
    doorLPanel.position.set(-doorW * 0.5, 0, -doorThick * 0.5);
    const doorLLatch = makeMesh('rear_door_latch_l', makeRoundedBox(0.024 * S, 0.11 * S, 0.024 * S, 0.006 * S, 1, 2.5), matTruss);
    doorLLatch.position.set(-doorW + 0.045 * S, 0, -doorThick - 0.008 * S);
    doorLOff.add(doorLPanel, doorLLatch);

    const doorRPivot = markNamedPart(mountPivotAtLocal('door_r_pivot', animGroup, [-L.bayW * 0.5 + 0.032 * S, L.bayY, L.bayRearZ - 0.004 * S], {
        role: 'door_hinge', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [0, 105] }, defaultOpenRatio: openAmount
    }));
    const doorROff = makeOffsetGroup(doorRPivot, 'door_r_offset', { rot: [0, openRad, 0] });
    const doorRPanel = markNamedPart(makeMesh('rear_door_r', bakeConvexEdgeHighlight(makeRoundedBox(doorW, doorH, doorThick, 0.008 * S, 2, 2.5)), matBody));
    doorRPanel.position.set(doorW * 0.5, 0, -doorThick * 0.5);
    const doorRLatch = makeMesh('rear_door_latch_r', makeRoundedBox(0.024 * S, 0.11 * S, 0.024 * S, 0.006 * S, 1, 2.5), matTruss);
    doorRLatch.position.set(doorW - 0.045 * S, 0, -doorThick - 0.008 * S);
    doorROff.add(doorRPanel, doorRLatch);

    // 5. Optional Hinged Side IMAG LED Wings & Compact Line-Array Speaker Pods
    if (hasSideWings) {
        const wingY = screenCenterY + 0.04 * S;
        const wingAngle = 0.28;
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const hingeX = sgn * (L.towerX + L.trussW * 0.5 + 0.015 * S);
            const wingPivot = markNamedPart(mountPivotAtLocal(`wing_${tag}_pivot`, animGroup, [hingeX, wingY, 0.02 * S], {
                role: 'wing_hinge', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
                limitsDeg: sgn > 0 ? { y: [-45, 15] } : { y: [-15, 45] }
            }));
            const wingOff = makeOffsetGroup(wingPivot, `wing_${tag}_offset`, { rot: [0, -sgn * wingAngle, 0] });

            const wingCab = markNamedPart(makeMesh(`led_wing_cab_${tag}`, makeRecessedPanel(L.wingW, L.wingH, L.wingD, 0.055 * S, 0.028 * S, 0.010 * S, { upAxis: '+z' }), matBody));
            wingCab.position.set(sgn * (L.wingW * 0.5 + 0.035 * S), 0, 0);
            wingOff.add(wingCab);

            const wingScreenW = L.wingW - 0.125 * S;
            const wingScreenH = L.wingH - 0.125 * S;
            const wingPlate = makeMesh(`led_wing_plate_${tag}`, makeRoundedBox(wingScreenW, wingScreenH, 0.016 * S, 0.004 * S, 1, 2.6), matDeck);
            wingPlate.position.set(sgn * (L.wingW * 0.5 + 0.035 * S), 0, L.wingD * 0.5 - 0.018 * S);
            wingOff.add(wingPlate);
            mountSurfaceDecal(`led_wing_decal_${tag}`, wingPlate, matScreenWing, [wingScreenW * 0.98, wingScreenH * 0.98], { face: '+z', surfaceOffset: 0.0045 });

            makeStrutBetween(`wing_hinge_top_${tag}`, [0, L.wingH * 0.34, 0], [sgn * 0.07 * S, L.wingH * 0.34, 0], 0.024 * S, matTruss, { parent: wingOff, embed: 0.02 * S });
            makeStrutBetween(`wing_hinge_bot_${tag}`, [0, -L.wingH * 0.34, 0], [sgn * 0.07 * S, -L.wingH * 0.34, 0], 0.024 * S, matTruss, { parent: wingOff, embed: 0.02 * S });

            const spkPod = markNamedPart(makeMesh(`line_array_pod_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(L.wingW * 0.84, 0.26 * S, 0.24 * S, 0.022 * S, 2, 2.4)), matDark));
            spkPod.position.set(sgn * (L.wingW * 0.5 + 0.035 * S), -L.wingH * 0.5 - 0.15 * S, 0.02 * S);
            spkPod.rotation.x = 0.12;
            wingOff.add(spkPod);
            makeStrutBetween(`spk_hang_l_${tag}`, [sgn * (L.wingW * 0.25 + 0.035 * S), -L.wingH * 0.5 + 0.01 * S, 0], [sgn * (L.wingW * 0.25 + 0.035 * S), -L.wingH * 0.5 - 0.05 * S, 0.02 * S], 0.016 * S, matTruss, { parent: wingOff });
            makeStrutBetween(`spk_hang_r_${tag}`, [sgn * (L.wingW * 0.75 + 0.035 * S), -L.wingH * 0.5 + 0.01 * S, 0], [sgn * (L.wingW * 0.75 + 0.035 * S), -L.wingH * 0.5 - 0.05 * S, 0.02 * S], 0.016 * S, matTruss, { parent: wingOff });

            addAutoCollider(wingOff, { name: `col_wing_${tag}`, type: 'box', parentNode: wingOff, layer: 'prop' });
        }
    }

    // 6. Hero Asymmetry: Stage-Right FOH Junction Box (-X) & Stage-Left RF Antenna Mast (+X)
    const juncBox = markNamedPart(makeMesh('foh_junction_box', bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.19 * S, 0.32 * S, 0.016 * S, 2, 2.5)), matDark));
    juncBox.position.set(-L.plinthW * 0.5 + 0.22 * S, L.footH + L.baseH + 0.105 * S, L.baseD * 0.24);
    juncBox.rotation.y = 0.04;
    const juncLed = makeMesh('foh_junction_led', makeRoundedBox(0.06 * S, 0.018 * S, 0.018 * S, 0.004 * S, 1, 2.5), matGlow, false);
    juncLed.position.set(-L.plinthW * 0.5 + 0.22 * S, L.footH + L.baseH + 0.16 * S, L.baseD * 0.24 + 0.158 * S);
    animGroup.add(juncBox, juncLed);

    const antBase = makeMesh('rf_antenna_base', makeRoundedBox(0.08 * S, 0.08 * S, 0.08 * S, 0.012 * S, 1, 2.5), matDark);
    antBase.position.set(L.towerX, L.trussTopY + hHalfY + 0.04 * S, -tHalf * 0.5);
    animGroup.add(antBase);
    makeStrutBetween('rf_antenna_mast', [L.towerX, L.trussTopY + hHalfY + 0.06 * S, -tHalf * 0.5], [L.towerX + 0.04 * S, L.trussTopY + hHalfY + 0.42 * S, -tHalf * 0.5], [0.010 * S, 0.005 * S], matTruss, { parent: animGroup });

    // 7. Standard Hardware Sockets & Analytical Colliders
    addSocket('tabletop_center', animGroup, [0, L.footH + L.baseH + 0.028 * S, L.baseD * 0.26], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('top_stack', animGroup, [0, L.trussTopY + hHalfY + 0.02 * S, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('interior_socket', drawerOff, [0, 0.01 * S, -L.drawerD * 0.45], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addSocket('vfx_emitter', animGroup, [0, L.trussTopY - hHalfY - 0.08 * S, tHalf + 0.18 * S], [0, 0, 0], { accepts: ['vfx_status', 'vfx_impact'] });

    addAutoCollider(plinthGroup, { name: 'col_stage_plinth', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider([ledCabinet, rearBay], { name: 'col_led_wall', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}