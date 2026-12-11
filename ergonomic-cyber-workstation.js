// Asset: ergonomic_cyber_workstation | Pack: office_tech | OpenPoly3D V1.0 Recipe
// Ergonomic sit-stand cyber workstation with dual articulated 512px telemetry monitors,
// prismatic under-desk drawer, rear cable management spine, and optional suspended PC tower.

export const meta = {
    id: 'ergonomic_cyber_workstation',
    name: 'Ergonomic Dual-Monitor Cyber Workstation',
    pack: 'office_tech',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.05, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['workstation_desk', 'openable_drawer', 'dual_monitor_rig', 'surface_placement'],
    sceneTags: ['workstation', 'desk', 'cyber', 'dual_monitor', 'office', 'ergonomic', 'tech', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'obsidian_cyan', options: ['obsidian_cyan', 'titanium_amber', 'carbon_magenta'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        widthSpan: { type: 'number', group: 'proportion', default: 1.56, min: 1.32, max: 1.80, step: 0.12 },
        hasSideTower: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Obsidian Cyber Rig', values: { colorway: 'obsidian_cyan', accentColor: '', widthSpan: 1.56, hasSideTower: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Minimal Desk', values: { colorway: 'titanium_amber', accentColor: '', widthSpan: 1.32, hasSideTower: false, openAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Command Center Max', values: { colorway: 'carbon_magenta', accentColor: '', widthSpan: 1.80, hasSideTower: true, openAmount: 0.8, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Midnight Ops Mode', values: { colorway: 'obsidian_cyan', accentColor: '#00E5FF', widthSpan: 1.68, hasSideTower: true, openAmount: 0.4, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Titanium Studio Clean', values: { colorway: 'titanium_amber', accentColor: '#FF9E2C', widthSpan: 1.56, hasSideTower: false, openAmount: 0.2, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['ergonomic_mesh_cyber_chair', 'modular_server_rack_cabinet', 'studio_boom_mic_console', 'smart_standing_whiteboard'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['obsidian_cyan', 'titanium_amber', 'carbon_magenta'], 'obsidian_cyan');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const widthSpan = clamp(options.widthSpan, 1.32, 1.80, 1.56);
    const hasSideTower = options.hasSideTower !== undefined ? Boolean(options.hasSideTower) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, widthSpan, hasSideTower, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        obsidian_cyan: { top: '#2E343E', frame: '#232830', metal: '#B8C4D0', matPad: '#1D222A', accent: '#2F6FD6', glow: '#00E5FF', glass: '#7AC8E8' },
        titanium_amber: { top: '#4B525E', frame: '#323842', metal: '#CFD7E0', matPad: '#2A2F38', accent: '#D4A24C', glow: '#FF9E2C', glass: '#A2D5F2' },
        carbon_magenta: { top: '#282B34', frame: '#1D2028', metal: '#AAB6C4', matPad: '#23222E', accent: '#C93B4B', glow: '#FF3B6B', glass: '#B59CE8' }
    };
    const pal = PALETTES[colorway] || PALETTES.obsidian_cyan;
    const glowHex = resolveHex(accentColor, pal.glow);
    const sm = roleProfile.smoothness || 2.55;

    const L = strictLayout({
        S,
        deskW: widthSpan * S,
        deskH: 0.75 * S,
        deskD: 0.78 * S,
        topThick: 0.046 * S,
        colX: (widthSpan * 0.5 - 0.115) * S,
        colZ: -0.05 * S,
        footLen: 0.66 * S,
        footH: 0.036 * S,
        footW: 0.088 * S,
        drawerW: 0.42 * S,
        drawerH: 0.095 * S,
        drawerD: 0.46 * S,
        drawerStroke: 0.28 * S,
        drawerX: (widthSpan * 0.22) * S,
        mastZ: (-0.78 * 0.5 + 0.068) * S,
        mastH: 0.39 * S,
        monW: 0.56 * S,
        monH: 0.32 * S,
        monD: 0.036 * S,
        monCenterY: (0.75 + 0.34) * S,
        monOffsetX: 0.285 * S,
        monOffsetZ: (-0.78 * 0.5 + 0.22) * S,
        towerW: 0.21 * S,
        towerH: 0.41 * S,
        towerD: 0.44 * S,
        towerX: -(widthSpan * 0.5 - 0.285) * S,
        hasSideTower
    });

    const matTop = makeMat('mat_ws_top', 'primary_surface', {
        color: pal.top, roughness: 0.70, metalness: 0.05,
        microKind: 'carbon_weave', weathering: roleProfile.weatheringPreset
    });
    const matFrame = makeMat('mat_ws_frame', 'secondary_trim', {
        color: pal.frame, roughness: 0.44, metalness: 0.44, hdrMetalness: 0.78,
        microKind: 'panel_lines'
    });
    const matMetal = makeMat('mat_ws_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matPad = makeMat('mat_ws_pad', 'secondary_trim', {
        color: pal.matPad, roughness: 0.86, metalness: 0.02, microKind: 'rubber'
    });
    const matTrimAccent = makeMat('mat_ws_accent', 'metal_hardware', {
        color: pal.accent, roughness: 0.30, metalness: 0.52, hdrMetalness: 0.85
    });
    const matGlass = makeMat('mat_ws_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.34, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_ws_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.32,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.32,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const drawHudScreen = (ctx, w, h, mode, gHex) => {
        ctx.fillStyle = '#0D131D';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = 'rgba(255,255,255,0.06)';
        ctx.lineWidth = 1;
        for (let gx = 24; gx < w; gx += 32) {
            ctx.beginPath(); ctx.moveTo(gx, 0); ctx.lineTo(gx, h); ctx.stroke();
        }
        for (let gy = 24; gy < h; gy += 32) {
            ctx.beginPath(); ctx.moveTo(0, gy); ctx.lineTo(w, gy); ctx.stroke();
        }
        ctx.fillStyle = '#151E2E';
        ctx.fillRect(0, 0, w, 28);
        ctx.fillStyle = gHex;
        ctx.fillRect(0, 26, w, 2);
        ctx.font = 'bold 13px monospace';
        ctx.fillStyle = '#E6F1FF';
        ctx.fillText(mode === 'left' ? 'NEURAL IDE // CORE_v4.2' : 'TELEMETRY // SYS_MATRIX', 14, 19, w - 120);
        ctx.fillStyle = gHex;
        ctx.fillText('ONLINE', w - 68, 19, 58);

        if (mode === 'left') {
            ctx.fillStyle = '#141D2B';
            ctx.fillRect(14, 40, 124, h - 54);
            ctx.fillRect(150, 40, w - 164, 118);
            ctx.fillRect(150, 168, w - 164, h - 182);
            const lines = ['01  import { kernel }', '02  const rig = init()', '03  rig.sync(120Hz)', '04  emit(mesh, glb)', '05  // status: OK'];
            ctx.font = '12px monospace';
            for (let i = 0; i < lines.length; i++) {
                ctx.fillStyle = i === 2 ? gHex : '#9DB2CE';
                ctx.fillText(lines[i], 162, 64 + i * 20, w - 190);
            }
            ctx.strokeStyle = gHex;
            ctx.lineWidth = 2.5;
            ctx.beginPath();
            for (let x = 0; x <= 290; x += 10) {
                const y = 204 + Math.sin(x * 0.06) * 16 + Math.cos(x * 0.14) * 7;
                if (x === 0) ctx.moveTo(164 + x, y); else ctx.lineTo(164 + x, y);
            }
            ctx.stroke();
            for (let b = 0; b < 5; b++) {
                ctx.fillStyle = b === 1 ? gHex : '#32445E';
                ctx.fillRect(24, 54 + b * 34, 96 - (b % 3) * 16, 16);
            }
        } else {
            ctx.strokeStyle = gHex;
            ctx.lineWidth = 2;
            ctx.beginPath(); ctx.arc(108, 138, 66, 0, Math.PI * 2); ctx.stroke();
            ctx.beginPath(); ctx.arc(108, 138, 42, 0, Math.PI * 2); ctx.stroke();
            ctx.beginPath(); ctx.moveTo(42, 138); ctx.lineTo(174, 138); ctx.moveTo(108, 72); ctx.lineTo(108, 204); ctx.stroke();
            ctx.fillStyle = gHex;
            ctx.beginPath(); ctx.arc(130, 118, 6, 0, Math.PI * 2); ctx.fill();
            const bars = [0.78, 0.56, 0.91, 0.64, 0.84, 0.48];
            for (let i = 0; i < bars.length; i++) {
                const bh = Math.round(bars[i] * 116);
                ctx.fillStyle = i === 2 ? gHex : '#2E6FD6';
                ctx.fillRect(210 + i * 44, 180 - bh, 26, bh);
            }
            ctx.font = '12px monospace';
            ctx.fillStyle = '#B8CBE0';
            ctx.fillText('GPU 62C  |  MEM 48%  |  NET 10G', 210, 214, 280);
        }
    };

    const matScreenL = makeCanvasDecal('mat_ws_screen_l', (ctx, w, h) => drawHudScreen(ctx, w, h, 'left', glowHex), {
        width: 512, height: 256, transparent: false, roughness: 0.12, metalness: 0.08,
        emissive: '#FFFFFF', emissiveIntensity: nightMode ? 1.25 : 0.36,
        dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.36,
        nightEmissive: '#FFFFFF', nightEmissiveIntensity: 1.25
    });
    const matScreenR = makeCanvasDecal('mat_ws_screen_r', (ctx, w, h) => drawHudScreen(ctx, w, h, 'right', glowHex), {
        width: 512, height: 256, transparent: false, roughness: 0.12, metalness: 0.08,
        emissive: '#FFFFFF', emissiveIntensity: nightMode ? 1.25 : 0.36,
        dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.36,
        nightEmissive: '#FFFFFF', nightEmissiveIntensity: 1.25
    });
    const matMacroPad = makeCanvasDecal('mat_ws_macropad', (ctx, w, h) => {
        ctx.fillStyle = '#121822';
        ctx.fillRect(0, 0, w, h);
        const cols = 3, rows = 2;
        const pad = 16, cw = (w - pad * (cols + 1)) / cols, ch = (h - pad * (rows + 1)) / rows;
        const labels = ['REC', 'MIC', 'CAM', 'LAY', 'DBG', 'RUN'];
        for (let r = 0; r < rows; r++) {
            for (let c = 0; c < cols; c++) {
                const idx = r * cols + c;
                const x = pad + c * (cw + pad), y = pad + r * (ch + pad);
                ctx.fillStyle = idx === 0 ? glowHex : '#243145';
                ctx.fillRect(x, y, cw, ch);
                ctx.strokeStyle = glowHex;
                ctx.lineWidth = 3;
                ctx.strokeRect(x, y, cw, ch);
                ctx.font = 'bold 20px monospace';
                ctx.fillStyle = idx === 0 ? '#0B1018' : '#E2EEFF';
                ctx.fillText(labels[idx], x + 12, y + ch * 0.62, cw - 20);
            }
        }
    }, {
        width: 256, height: 160, transparent: false, roughness: 0.18, metalness: 0.06,
        emissive: '#FFFFFF', emissiveIntensity: nightMode ? 1.10 : 0.28,
        dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.28,
        nightEmissive: '#FFFFFF', nightEmissiveIntensity: 1.10
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.obsidian_cyan;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_ws_top) matByName.mat_ws_top.color.set(p.top);
        if (matByName.mat_ws_frame) matByName.mat_ws_frame.color.set(p.frame);
        if (matByName.mat_ws_metal) matByName.mat_ws_metal.color.set(p.metal);
        if (matByName.mat_ws_pad) matByName.mat_ws_pad.color.set(p.matPad);
        if (matByName.mat_ws_accent) matByName.mat_ws_accent.color.set(p.accent);
        if (matByName.mat_ws_glass) matByName.mat_ws_glass.color.set(p.glass);
        if (matByName.mat_ws_glow) {
            matByName.mat_ws_glow.color.set(g);
            setDayEmissive(matByName.mat_ws_glow, g, 0.32);
            setNightEmissive(matByName.mat_ws_glow, g, 1.55);
        }
    });

    const deskBodyGroup = [];

    // 1. Ergonomic Sit-Stand Dual-Column C-Frame Base (Zero Orphaned Legs)
    const underTopY = L.deskH - L.topThick;
    const padGeo = makeLatheProfile([[0, 0], [0.026 * S, 0], [0.028 * S, 0.012 * S], [0.022 * S, 0.018 * S], [0, 0.018 * S]], 10);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const cx = sgn * L.colX;

        const foot = markNamedPart(makeMesh(`desk_foot_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(L.footW, L.footH, L.footLen, 0.012 * S, 2, sm)), matFrame));
        foot.position.set(cx, 0.012 * S + L.footH * 0.5, 0.01 * S);
        animGroup.add(foot);
        deskBodyGroup.push(foot);

        for (const zf of [-0.26 * S, 0.27 * S]) {
            const pad = makeMesh(`desk_level_pad_${tag}_${zf > 0 ? 'f' : 'b'}`, padGeo, matPad);
            pad.position.set(cx, 0, zf);
            animGroup.add(pad);
        }

        const colLowerH = underTopY * 0.54;
        const colLower = markNamedPart(makeMesh(`desk_column_lower_${tag}`, makeRoundedBox(0.082 * S, colLowerH, 0.112 * S, 0.014 * S, 2, sm), matFrame));
        colLower.position.set(cx, L.footH + colLowerH * 0.5, L.colZ);
        animGroup.add(colLower);

        const collar = makeMesh(`desk_column_collar_${tag}`, makeRoundedBox(0.090 * S, 0.022 * S, 0.120 * S, 0.006 * S, 1, 2.5), matMetal);
        collar.position.set(cx, L.footH + colLowerH, L.colZ);
        animGroup.add(collar);

        const colUpperH = underTopY - (L.footH + colLowerH) + 0.02 * S;
        const colUpper = makeMesh(`desk_column_upper_${tag}`, makeRoundedBox(0.068 * S, colUpperH, 0.094 * S, 0.010 * S, 2, sm), matMetal);
        colUpper.position.set(cx, L.footH + colLowerH + colUpperH * 0.5 - 0.01 * S, L.colZ);
        animGroup.add(colUpper);

        const bracket = makeMesh(`desk_top_bracket_${tag}`, makeRoundedBox(0.084 * S, 0.036 * S, L.deskD * 0.72, 0.008 * S, 1, 2.5), matFrame);
        bracket.position.set(cx, underTopY - 0.012 * S, 0);
        animGroup.add(bracket);
    }
    padGeo.dispose();

    const crossbar = markNamedPart(makeMesh('desk_crossbar_beam', makeRoundedBox(L.colX * 2.0, 0.064 * S, 0.072 * S, 0.010 * S, 2, sm), matFrame));
    crossbar.position.set(0, underTopY - 0.036 * S, L.colZ);
    animGroup.add(crossbar);

    const lowerTie = makeStrutBetween('desk_rear_tie_bar', [-L.colX, 0.24 * S, L.colZ - 0.035 * S], [L.colX, 0.24 * S, L.colZ - 0.035 * S], 0.016 * S, matMetal, { parent: animGroup, embed: 0.02 * S });
    deskBodyGroup.push(crossbar, lowerTie);

    // 2. Sculpted Tabletop, Edge Accent Trim & Rear Cable Trough
    const topMesh = markNamedPart(makeMesh('desk_tabletop', bakeConvexEdgeHighlight(makeRoundedBox(L.deskW, L.topThick, L.deskD, 0.016 * S, 2, sm)), matTop));
    topMesh.position.set(0, L.deskH - L.topThick * 0.5, 0);
    animGroup.add(topMesh);
    deskBodyGroup.push(topMesh);

    const rearGlowRail = makeMesh('desk_rear_led_strip', makeRoundedBox(L.deskW * 0.72, 0.012 * S, 0.014 * S, 0.004 * S, 1, 2.5), matGlow, false);
    rearGlowRail.position.set(0, L.deskH - L.topThick * 0.5, -L.deskD * 0.5 - 0.003 * S);
    animGroup.add(rearGlowRail);

    const grommetTray = makeMesh('desk_cable_grommet', makeRecessedPanel(0.32 * S, 0.026 * S, 0.082 * S, 0.012 * S, 0.018 * S, 0.004 * S, { upAxis: '+y' }), matFrame);
    grommetTray.position.set(0, L.deskH - 0.006 * S, -L.deskD * 0.5 + 0.085 * S);
    animGroup.add(grommetTray);

    const cableTrough = markNamedPart(makeMesh('desk_rear_cable_trough', makeRecessedPanel(L.deskW * 0.58, 0.095 * S, 0.11 * S, 0.014 * S, 0.075 * S, 0.005 * S, { upAxis: '+y' }), matFrame));
    cableTrough.position.set(0, underTopY - 0.075 * S, -L.deskD * 0.5 + 0.12 * S);
    animGroup.add(cableTrough);

    const rearModesty = makeMesh('desk_rear_louver_panel', makeRecessedPanel(L.deskW * 0.64, 0.14 * S, 0.028 * S, 0.022 * S, 0.014 * S, 0.005 * S, { upAxis: '-z' }), matFrame);
    rearModesty.position.set(0, underTopY - 0.11 * S, -L.deskD * 0.5 + 0.055 * S);
    animGroup.add(rearModesty);

    for (let i = 0; i < 3; i++) {
        const slat = makeMesh(`desk_rear_slat_${i + 1}`, makeRoundedBox(L.deskW * 0.54, 0.012 * S, 0.016 * S, 0.003 * S, 1, 2.5), matMetal);
        slat.position.set(0, underTopY - (0.078 + i * 0.030) * S, -L.deskD * 0.5 + 0.044 * S);
        animGroup.add(slat);
    }

    // 3. Under-Desk Prismatic Sliding Drawer (Zeroed Pivot + Offset Group)
    const drawerCenterY = underTopY - L.drawerH * 0.5 - 0.016 * S;
    const drawerHousing = makeMesh('desk_drawer_housing', makeRecessedPanel(L.drawerW + 0.036 * S, L.drawerH + 0.028 * S, L.drawerD + 0.024 * S, 0.016 * S, L.drawerD * 0.92, 0.005 * S, { upAxis: '+z' }), matFrame);
    drawerHousing.position.set(L.drawerX, drawerCenterY, L.deskD * 0.5 - (L.drawerD + 0.024 * S) * 0.5 - 0.035 * S);
    animGroup.add(drawerHousing);

    const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_main_pivot', animGroup, [L.drawerX, drawerCenterY, L.deskD * 0.5 - 0.045 * S], {
        role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [0, L.drawerStroke] }, defaultOpenRatio: openAmount
    }));
    const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_slide_offset', { pos: [0, 0, openAmount * L.drawerStroke] });
    const drawerBox = markNamedPart(makeMesh('desk_drawer_box', makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.018 * S, L.drawerH * 0.78, 0.005 * S, { upAxis: '+y' }), matFrame));
    drawerBox.position.set(0, 0, -L.drawerD * 0.5);
    const drawerFront = makeMesh('desk_drawer_front', bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.014 * S, L.drawerH + 0.010 * S, 0.022 * S, 0.007 * S, 2, sm)), matTop);
    drawerFront.position.set(0, 0, 0.008 * S);
    const drawerPull = makeMesh('desk_drawer_pull', makeRoundedBox(0.13 * S, 0.016 * S, 0.022 * S, 0.005 * S, 1, 2.5), matMetal);
    drawerPull.position.set(0, 0, 0.024 * S);
    const drawerLed = makeMesh('desk_drawer_led', makeRoundedBox(0.036 * S, 0.007 * S, 0.008 * S, 0.002 * S, 1, 2.4), matGlow, false);
    drawerLed.position.set(-L.drawerW * 0.34, 0, 0.020 * S);
    drawerOff.add(drawerBox, drawerFront, drawerPull, drawerLed);

    // 4. Desktop Ergonomic Peripherals (Mat, Keyboard, Mouse, Audio DAC, Macro Pad, Tumbler)
    const deskPad = markNamedPart(makeMesh('desk_ergo_mat', makeRoundedBox(L.deskW * 0.56, 0.007 * S, 0.34 * S, 0.003 * S, 1, 2.6), matPad));
    deskPad.position.set(0, L.deskH + 0.0035 * S, 0.14 * S);
    animGroup.add(deskPad);

    const kbBase = markNamedPart(makeMesh('cyber_keyboard_chassis', bakeConvexEdgeHighlight(makeRoundedBox(0.38 * S, 0.020 * S, 0.135 * S, 0.006 * S, 2, sm)), matFrame));
    kbBase.position.set(-0.04 * S, L.deskH + 0.016 * S, 0.15 * S);
    kbBase.rotation.x = 0.09;
    const kbKeys = makeMesh('cyber_keyboard_keys', makeRoundedBox(0.35 * S, 0.012 * S, 0.108 * S, 0.003 * S, 1, 2.5), matPad);
    kbKeys.position.set(-0.04 * S, L.deskH + 0.027 * S, 0.148 * S);
    kbKeys.rotation.x = 0.09;
    const kbAccent = makeMesh('cyber_keyboard_led', makeRoundedBox(0.35 * S, 0.005 * S, 0.008 * S, 0.002 * S, 1, 2.4), matGlow, false);
    kbAccent.position.set(-0.04 * S, L.deskH + 0.024 * S, 0.088 * S);
    const wristRest = makeMesh('cyber_wrist_rest', makeRoundedBox(0.38 * S, 0.016 * S, 0.068 * S, 0.007 * S, 2, 2.4), matPad);
    wristRest.position.set(-0.04 * S, L.deskH + 0.013 * S, 0.262 * S);
    animGroup.add(kbBase, kbKeys, kbAccent, wristRest);

    const mouseBody = markNamedPart(makeMesh('cyber_ergo_mouse', makeRoundedBox(0.064 * S, 0.036 * S, 0.108 * S, 0.016 * S, 2, 2.3), matFrame));
    mouseBody.position.set(-0.30 * S, L.deskH + 0.022 * S, 0.16 * S);
    const mouseWheel = makeMesh('cyber_mouse_wheel', makeRoundedBox(0.010 * S, 0.012 * S, 0.022 * S, 0.004 * S, 1, 2.4), matGlow, false);
    mouseWheel.position.set(-0.30 * S, L.deskH + 0.038 * S, 0.132 * S);
    animGroup.add(mouseBody, mouseWheel);

    // Right-side (-X) Audio DAC & Rotary Volume Dial
    const dacX = -L.deskW * 0.37, dacZ = 0.03 * S;
    const dacBox = markNamedPart(makeMesh('cyber_audio_dac', bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, 0.036 * S, 0.115 * S, 0.008 * S, 2, sm)), matFrame));
    dacBox.position.set(dacX, L.deskH + 0.018 * S, dacZ);
    const rKnob = 0.026 * S;
    const dacKnobGeo = makeLatheProfile([[0, 0], [rKnob, 0], [rKnob, 0.020 * S], [rKnob * 0.88, 0.024 * S], [0, 0.024 * S]], 12);
    const dacKnob = makeMesh('cyber_audio_dial', dacKnobGeo, matMetal);
    dacKnob.position.set(dacX, L.deskH + 0.034 * S, dacZ);
    const dacRing = makeMesh('cyber_audio_led_ring', makeRoundedBox(0.085 * S, 0.006 * S, 0.008 * S, 0.002 * S, 1, 2.4), matGlow, false);
    dacRing.position.set(dacX, L.deskH + 0.018 * S, dacZ + 0.056 * S);
    animGroup.add(dacBox, dacKnob, dacRing);
    dacKnobGeo.dispose();

    // Left-side (+X) Angled Macro Deck & Cyber Tumbler (Asymmetric Hero Detail)
    const macroX = L.deskW * 0.25, macroZ = 0.05 * S;
    const macroStand = markNamedPart(makeMesh('cyber_macropad_body', bakeConvexEdgeHighlight(makeRoundedBox(0.135 * S, 0.086 * S, 0.026 * S, 0.007 * S, 2, sm)), matFrame));
    macroStand.position.set(macroX, L.deskH + 0.044 * S, macroZ);
    macroStand.rotation.set(-0.48, -0.26, 0);
    animGroup.add(macroStand);
    mountSurfaceDecal('cyber_macropad_screen', macroStand, matMacroPad, [0.118 * S, 0.072 * S], { face: '+z', surfaceOffset: 0.0045 });

    const rCup = 0.036 * S;
    const cupGeo = makeLatheProfile([[0, 0], [rCup * 0.82, 0], [rCup, 0.135 * S], [rCup * 0.96, 0.150 * S], [0, 0.150 * S]], 12);
    const cupMesh = makeMesh('cyber_coffee_tumbler', cupGeo, matTrimAccent);
    cupMesh.position.set(L.deskW * 0.39, L.deskH, 0.16 * S);
    animGroup.add(cupMesh);
    cupGeo.dispose();

    // 5. Dual-Monitor Articulated Rig (Center Mast + Pneumatic Arms + Zeroed Gimbal Pivots)
    const monitorRigGroup = [];
    const clampBase = markNamedPart(makeMesh('monitor_arm_clamp', bakeConvexEdgeHighlight(makeRoundedBox(0.12 * S, 0.095 * S, 0.105 * S, 0.012 * S, 2, sm)), matFrame));
    clampBase.position.set(0, L.deskH + 0.018 * S, L.mastZ);
    animGroup.add(clampBase);
    monitorRigGroup.push(clampBase);

    const rMast = 0.024 * S;
    const mastGeo = makeLatheProfile([[0, 0], [rMast, 0], [rMast, L.mastH], [rMast * 0.78, L.mastH + 0.014 * S], [0, L.mastH + 0.014 * S]], 12);
    const mastMesh = markNamedPart(makeMesh('monitor_center_mast', mastGeo, matMetal));
    mastMesh.position.set(0, L.deskH + 0.03 * S, L.mastZ);
    animGroup.add(mastMesh);
    monitorRigGroup.push(mastMesh);
    mastGeo.dispose();

    const hubCollar = makeMesh('monitor_arm_hub', makeRoundedBox(0.11 * S, 0.072 * S, 0.076 * S, 0.012 * S, 2, sm), matFrame);
    hubCollar.position.set(0, L.deskH + 0.25 * S, L.mastZ + 0.012 * S);
    animGroup.add(hubCollar);

    for (const sgn of [1, -1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const hubPt = [sgn * 0.045 * S, L.deskH + 0.25 * S, L.mastZ + 0.018 * S];
        const elbowPt = [sgn * 0.22 * S, L.deskH + 0.29 * S, L.mastZ + 0.065 * S];
        const vesaPt = [sgn * L.monOffsetX, L.monCenterY, L.monOffsetZ - 0.032 * S];

        makeStrutBetween(`monitor_arm_lower_${tag}`, hubPt, elbowPt, 0.017 * S, matFrame, { parent: animGroup, embed: 0.015 * S });
        makeStrutBetween(`monitor_arm_upper_${tag}`, elbowPt, vesaPt, 0.015 * S, matMetal, { parent: animGroup, embed: 0.015 * S });

        const elbowJoint = makeMesh(`monitor_elbow_${tag}`, makeRoundedBox(0.044 * S, 0.048 * S, 0.044 * S, 0.012 * S, 2, sm), matTrimAccent);
        elbowJoint.position.set(elbowPt[0], elbowPt[1], elbowPt[2]);
        animGroup.add(elbowJoint);

        const monPivot = markNamedPart(mountPivotAtLocal(`monitor_${tag}_pivot`, animGroup, vesaPt, {
            role: 'monitor_gimbal', kind: 'rigid_pivot', order: 'YXZ',
            axes: ['x', 'y'], limitsDeg: { x: [-15, 20], y: [-35, 35] }
        }));
        const toeYaw = -sgn * (0.22 + openAmount * 0.08);
        const monOff = makeOffsetGroup(monPivot, `monitor_${tag}_offset`, { rot: [-0.06, toeYaw, 0] });

        const vesaPlate = makeMesh(`monitor_vesa_${tag}`, makeRoundedBox(0.115 * S, 0.115 * S, 0.022 * S, 0.006 * S, 1, 2.5), matMetal);
        vesaPlate.position.set(0, 0, 0.008 * S);

        const rearShell = markNamedPart(makeMesh(`monitor_shell_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(L.monW * 0.88, L.monH * 0.84, 0.026 * S, 0.010 * S, 2, sm)), matFrame));
        rearShell.position.set(0, 0, 0.024 * S);

        const rearBiasBar = makeMesh(`monitor_bias_led_${tag}`, makeRoundedBox(L.monW * 0.56, 0.014 * S, 0.012 * S, 0.004 * S, 1, 2.4), matGlow, false);
        rearBiasBar.position.set(0, L.monH * 0.24, 0.009 * S);

        const bezel = markNamedPart(makeMesh(`monitor_bezel_${tag}`, makeRecessedPanel(L.monW, L.monH, L.monD, 0.016 * S, 0.012 * S, 0.006 * S, { upAxis: '+z' }), matFrame));
        bezel.position.set(0, 0, 0.044 * S);

        const screenBacking = makeMesh(`monitor_screen_plate_${tag}`, makeRoundedBox(L.monW - 0.036 * S, L.monH - 0.036 * S, 0.010 * S, 0.002 * S, 1, 2.6), matPad);
        screenBacking.position.set(0, 0, 0.049 * S);

        const chinAccent = makeMesh(`monitor_chin_accent_${tag}`, makeRoundedBox(0.085 * S, 0.006 * S, 0.008 * S, 0.002 * S, 1, 2.4), matGlow, false);
        chinAccent.position.set(0, -L.monH * 0.5 + 0.009 * S, 0.061 * S);

        monOff.add(vesaPlate, rearShell, rearBiasBar, bezel, screenBacking, chinAccent);
        monitorRigGroup.push(bezel);

        mountSurfaceDecal(`monitor_hud_${tag}`, screenBacking, sgn > 0 ? matScreenL : matScreenR, [L.monW - 0.044 * S, L.monH - 0.044 * S], { face: '+z', surfaceOffset: 0.0045 });

        if (sgn > 0) {
            const lightBar = markNamedPart(makeMesh('monitor_overhead_lightbar', makeRoundedBox(0.32 * S, 0.022 * S, 0.034 * S, 0.008 * S, 2, sm), matFrame));
            lightBar.position.set(0, L.monH * 0.5 + 0.016 * S, 0.056 * S);
            const lightDiffuser = makeMesh('monitor_lightbar_glow', makeRoundedBox(0.28 * S, 0.008 * S, 0.016 * S, 0.003 * S, 1, 2.4), matGlow, false);
            lightDiffuser.position.set(0, L.monH * 0.5 + 0.005 * S, 0.062 * S);
            monOff.add(lightBar, lightDiffuser);
        } else {
            const camBody = makeMesh('monitor_webcam_pod', makeRoundedBox(0.068 * S, 0.026 * S, 0.032 * S, 0.008 * S, 2, sm), matFrame);
            camBody.position.set(0, L.monH * 0.5 + 0.014 * S, 0.050 * S);
            const camLens = makeMesh('monitor_webcam_lens', makeRoundedBox(0.018 * S, 0.016 * S, 0.010 * S, 0.005 * S, 1, 2.4), matMetal);
            camLens.position.set(0, L.monH * 0.5 + 0.014 * S, 0.065 * S);
            monOff.add(camBody, camLens);
        }
    }

    // 6. Optional Suspended Cyber PC Tower (Structure Knob: hasSideTower)
    if (hasSideTower) {
        const ty = underTopY - L.towerH * 0.5 - 0.035 * S;
        const tz = 0.01 * S;

        const towerBody = markNamedPart(makeMesh('cyber_pc_tower_chassis', bakeConvexEdgeHighlight(makeRoundedBox(L.towerW, L.towerH, L.towerD, 0.014 * S, 2, sm)), matFrame));
        towerBody.position.set(L.towerX, ty, tz);
        animGroup.add(towerBody);
        deskBodyGroup.push(towerBody);

        const frontIntake = makeMesh('cyber_pc_front_intake', makeRecessedPanel(L.towerW - 0.036 * S, L.towerH - 0.065 * S, 0.024 * S, 0.014 * S, 0.014 * S, 0.004 * S, { upAxis: '+z' }), matPad);
        frontIntake.position.set(L.towerX, ty - 0.008 * S, tz + L.towerD * 0.5 + 0.002 * S);
        const frontGlow = makeMesh('cyber_pc_front_led', makeRoundedBox(0.012 * S, L.towerH * 0.72, 0.012 * S, 0.004 * S, 1, 2.4), matGlow, false);
        frontGlow.position.set(L.towerX + L.towerW * 0.36, ty, tz + L.towerD * 0.5 + 0.008 * S);

        const coreGlow = makeMesh('cyber_pc_gpu_core', makeRoundedBox(0.032 * S, 0.055 * S, L.towerD * 0.56, 0.008 * S, 1, 2.4), matGlow, false);
        coreGlow.position.set(L.towerX + L.towerW * 0.38, ty, tz);
        const glassSide = makeMesh('cyber_pc_glass_side', makeRoundedBox(0.010 * S, L.towerH * 0.74, L.towerD * 0.78, 0.003 * S, 1, 2.5), matGlass, false);
        glassSide.position.set(L.towerX + L.towerW * 0.5 + 0.003 * S, ty, tz);
        animGroup.add(frontIntake, frontGlow, coreGlow, glassSide);

        for (const zs of [-0.14 * S, 0.14 * S]) {
            const strap = makeMesh(`cyber_pc_cradle_${zs > 0 ? 'f' : 'b'}`, makeRoundedBox(L.towerW + 0.034 * S, L.towerH + 0.056 * S, 0.028 * S, 0.006 * S, 1, 2.5), matMetal);
            strap.position.set(L.towerX, ty + 0.018 * S, tz + zs);
            animGroup.add(strap);
        }

        const cableGeo = makeTaperedTube([
            [L.towerX, ty + 0.08 * S, tz - L.towerD * 0.5 + 0.01 * S],
            [L.towerX + 0.04 * S, ty + 0.16 * S, -L.deskD * 0.5 + 0.14 * S],
            [L.towerX + 0.16 * S, underTopY - 0.06 * S, -L.deskD * 0.5 + 0.12 * S]
        ], 0.014 * S, 12, 8);
        const cableMesh = makeMesh('cyber_pc_umbilical', cableGeo, matPad);
        animGroup.add(cableMesh);
        cableGeo.dispose();
    }

    // 7. Standard Sockets & Analytical Colliders
    addSocket('tabletop_center', animGroup, [0, L.deskH, 0.04 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('interior_socket', drawerOff, [0, -0.012 * S, -L.drawerD * 0.45], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addSocket('cup_slot', animGroup, [L.deskW * 0.39, L.deskH, 0.16 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider(deskBodyGroup, { name: 'col_workstation_desk', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(monitorRigGroup, { name: 'col_workstation_monitors', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}