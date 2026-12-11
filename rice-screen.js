// Asset: rice_screen | Pack: interior | OpenPoly3D V1.0 Recipe
// Archetype: ergonomic_furniture | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
    id: 'rice_screen',
    name: 'Shoji Rice Paper Screen',
    pack: 'interior',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.85, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['room_divider', 'foldable_screen', 'privacy_partition', 'ambient_lantern_glow'],
    sceneTags: ['rice_screen', 'shoji', 'folding_screen', 'room_divider', 'furniture', 'interior', 'wood', 'vinyl_chibi'],
    region: ['east_asia'],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'hinoki_cream', options: ['hinoki_cream', 'ebony_lacquer', 'walnut_gold'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        panelWidth: { type: 'number', group: 'proportion', default: 0.50, min: 0.42, max: 0.60, step: 0.06 },
        latticeStyle: { type: 'select', group: 'structure', default: 'kumiko_grid', options: ['kumiko_grid', 'diamond_crest', 'minimal_zen'] },
        openAmount: { type: 'number', group: 'state', default: 0.4, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Hinoki Kumiko Screen',
            values: { colorway: 'hinoki_cream', accentColor: '', panelWidth: 0.50, latticeStyle: 'kumiko_grid', openAmount: 0.4, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Zen Divider',
            values: { colorway: 'hinoki_cream', accentColor: '', panelWidth: 0.42, latticeStyle: 'minimal_zen', openAmount: 0.0, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Walnut Crest',
            values: { colorway: 'walnut_gold', accentColor: '', panelWidth: 0.60, latticeStyle: 'diamond_crest', openAmount: 0.8, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Lantern Glow Evening',
            values: { colorway: 'ebony_lacquer', accentColor: '#FF9E2C', panelWidth: 0.50, latticeStyle: 'diamond_crest', openAmount: 0.4, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Ebony Minimalist',
            values: { colorway: 'ebony_lacquer', accentColor: '#C93B4B', panelWidth: 0.54, latticeStyle: 'minimal_zen', openAmount: 0.6, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['tatami_floor_mat', 'low_chabudai_table', 'paper_andon_lantern', 'lacquer_tea_cabinet'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeGroup, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['hinoki_cream', 'ebony_lacquer', 'walnut_gold'], 'hinoki_cream');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const panelWidth = clamp(options.panelWidth, 0.42, 0.60, 0.50);
    const latticeStyle = pick(options.latticeStyle, ['kumiko_grid', 'diamond_crest', 'minimal_zen'], 'kumiko_grid');
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.4);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, panelWidth, latticeStyle, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        hinoki_cream: { wood: '#B98A58', darkWood: '#7E5430', paper: '#F7EFE0', brass: '#D4A24C', silk: '#C93B4B', glow: '#FF9E2C', ink: '#2B3038' },
        ebony_lacquer: { wood: '#2B282A', darkWood: '#4A2428', paper: '#F4EBD9', brass: '#DFB15B', silk: '#C93B4B', glow: '#FF9E2C', ink: '#1E242B' },
        walnut_gold: { wood: '#6E4726', darkWood: '#4B2E17', paper: '#F5E7C8', brass: '#E2B454', silk: '#2F6FD6', glow: '#FFB84D', ink: '#322922' }
    };
    const pal = PALETTES[colorway] || PALETTES.hinoki_cream;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        panelW: panelWidth * S,
        screenH: 1.72 * S,
        frameD: 0.042 * S,
        stileW: 0.046 * S,
        topRailH: 0.056 * S,
        botRailH: 0.054 * S,
        footH: 0.052 * S,
        kickH: 0.34 * S,
        transomH: 0.22 * S,
        paperThick: 0.012 * S,
        mullionW: 0.014 * S,
        mullionD: 0.012 * S,
        hingeGap: 0.008 * S,
        rHinge: 0.009 * S,
        lanternX: -panelWidth * 0.20 * S,
        lanternZ: 0.135 * S,
        lanternW: 0.145 * S,
        lanternH: 0.26 * S,
        foldDeg: 52 - openAmount * 44
    });

    const matWood = makeMat('mat_screen_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.72, metalness: 0.03, weathering: roleProfile.weatheringPreset
    });
    const matDarkWood = makeMat('mat_screen_trim', 'secondary_trim', {
        color: pal.darkWood, roughness: 0.68, metalness: 0.04
    });
    const matPaper = makeMat('mat_washi_paper', 'primary_surface', {
        color: pal.paper, roughness: 0.88, metalness: 0.0, microKind: 'cloth_fold'
    });
    const matBrass = makeMat('mat_screen_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matSilk = makeMat('mat_tassel_silk', 'cloth_accent', {
        color: pal.silk, roughness: 0.80, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matGlow = makeMat('mat_andon_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.04,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const makeInkDecal = (decalName, variant) => makeCanvasDecal(decalName, (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        // Subtle warm mist bands
        const grad = ctx.createLinearGradient(0, h * 0.15, 0, h * 0.92);
        grad.addColorStop(0, 'rgba(212, 162, 76, 0.10)');
        grad.addColorStop(0.55, 'rgba(130, 118, 98, 0.06)');
        grad.addColorStop(1, 'rgba(70, 62, 54, 0.14)');
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, w, h);

        // Soft sumi-e mountain silhouette along lower horizon
        ctx.fillStyle = 'rgba(48, 54, 62, 0.22)';
        ctx.beginPath();
        ctx.moveTo(0, h * 0.86);
        if (variant === 'center') {
            ctx.quadraticCurveTo(w * 0.30, h * 0.62, w * 0.55, h * 0.76);
            ctx.quadraticCurveTo(w * 0.78, h * 0.64, w, h * 0.80);
        } else if (variant === 'left') {
            ctx.quadraticCurveTo(w * 0.42, h * 0.70, w, h * 0.84);
        } else {
            ctx.quadraticCurveTo(w * 0.52, h * 0.68, w, h * 0.78);
        }
        ctx.lineTo(w, h);
        ctx.lineTo(0, h);
        ctx.closePath();
        ctx.fill();

        // Rising vermilion sun on center panel
        if (variant === 'center') {
            ctx.fillStyle = 'rgba(201, 59, 75, 0.78)';
            ctx.beginPath();
            ctx.arc(w * 0.56, h * 0.30, w * 0.15, 0, Math.PI * 2);
            ctx.fill();
        }

        // Ink bamboo stalks
        ctx.strokeStyle = 'rgba(38, 44, 52, 0.82)';
        ctx.lineCap = 'round';
        const stalks = variant === 'center'
            ? [[0.24, 0.96, 0.30, 0.18, 8], [0.36, 0.96, 0.40, 0.32, 6]]
            : variant === 'left'
                ? [[0.68, 0.96, 0.60, 0.20, 7], [0.54, 0.96, 0.50, 0.42, 5]]
                : [[0.34, 0.96, 0.42, 0.22, 7], [0.48, 0.96, 0.54, 0.44, 5]];

        for (const [x0, y0, x1, y1, lw] of stalks) {
            ctx.lineWidth = lw;
            ctx.beginPath();
            ctx.moveTo(w * x0, h * y0);
            ctx.quadraticCurveTo(w * ((x0 + x1) * 0.5 + 0.03), h * 0.55, w * x1, h * y1);
            ctx.stroke();

            // Bamboo nodes & leaves
            for (let n = 1; n <= 4; n++) {
                const t = n / 5;
                const nx = w * (x0 + (x1 - x0) * t + 0.015);
                const ny = h * (y0 + (y1 - y0) * t);
                ctx.lineWidth = lw * 0.45;
                ctx.beginPath();
                ctx.moveTo(nx - lw * 1.1, ny);
                ctx.lineTo(nx + lw * 1.1, ny);
                ctx.stroke();

                ctx.fillStyle = 'rgba(38, 44, 52, 0.75)';
                const dir = (n % 2 === 0 ? 1 : -1);
                for (let lf = 0; lf < 2; lf++) {
                    ctx.save();
                    ctx.translate(nx, ny);
                    ctx.rotate(dir * (0.45 + lf * 0.42));
                    ctx.beginPath();
                    ctx.ellipse(dir * w * 0.08, 0, w * 0.085, h * 0.014, 0, 0, Math.PI * 2);
                    ctx.fill();
                    ctx.restore();
                }
            }
        }

        // Red hanko artist seal on center panel
        if (variant === 'center') {
            ctx.fillStyle = '#C93B4B';
            ctx.fillRect(w * 0.74, h * 0.72, w * 0.10, w * 0.10);
            ctx.fillStyle = '#F7EFE0';
            ctx.font = `bold ${Math.round(w * 0.055)}px serif`;
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillText('和', w * 0.79, h * 0.72 + w * 0.05, w * 0.08);
        }
    }, { width: 512, height: 512, roughness: 0.88, metalness: 0.0, transparent: true });

    const matArtCenter = makeInkDecal('mat_shoji_art_center', 'center');
    const matArtLeft = makeInkDecal('mat_shoji_art_left', 'left');
    const matArtRight = makeInkDecal('mat_shoji_art_right', 'right');

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.hinoki_cream;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_screen_wood) matByName.mat_screen_wood.color.set(p.wood);
        if (matByName.mat_screen_trim) matByName.mat_screen_trim.color.set(p.darkWood);
        if (matByName.mat_washi_paper) matByName.mat_washi_paper.color.set(p.paper);
        if (matByName.mat_screen_brass) matByName.mat_screen_brass.color.set(p.brass);
        if (matByName.mat_tassel_silk) matByName.mat_tassel_silk.color.set(p.silk);
        if (matByName.mat_andon_glow) {
            matByName.mat_andon_glow.color.set(g);
            setDayEmissive(matByName.mat_andon_glow, g, 0.22);
            setNightEmissive(matByName.mat_andon_glow, g, 1.45);
        }
    });

    const smooth = roleProfile.smoothness || 2.45;
    const innerW = L.panelW - L.stileW * 2;
    const kickBotY = L.footH + L.botRailH;
    const kickTopY = kickBotY + L.kickH;
    const paperBotY = kickTopY + L.botRailH * 0.65;
    const paperTopY = L.screenH - L.topRailH;
    const paperH = paperTopY - paperBotY;
    const transomY = paperTopY - L.transomH;

    // Shared reusable geometries
    const stileGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.stileW, L.screenH - L.footH * 0.4, L.frameD, 0.008 * S, 2, smooth));
    const topRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.panelW + 0.010 * S, L.topRailH, L.frameD + 0.008 * S, 0.010 * S, 2, smooth));
    const botRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(innerW + 0.016 * S, L.botRailH, L.frameD - 0.004 * S, 0.006 * S, 2, smooth));
    const midRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(innerW + 0.016 * S, L.botRailH * 0.72, L.frameD - 0.002 * S, 0.006 * S, 2, smooth));
    const footGeo = makeLatheProfile([
        [0, 0], [0.022 * S, 0], [0.026 * S, 0.014 * S],
        [0.023 * S, L.footH + 0.012 * S], [0, L.footH + 0.012 * S]
    ], 10);
    const ferruleGeo = makeLatheProfile([
        [0, 0], [0.024 * S, 0], [0.027 * S, 0.022 * S],
        [0.025 * S, 0.028 * S], [0, 0.028 * S]
    ], 10);
    const kickPanelGeo = makeRecessedPanel(innerW + 0.008 * S, L.kickH + 0.008 * S, 0.016 * S, 0.028 * S, 0.007 * S, 0.004 * S);
    const paperGeo = makeRoundedBox(innerW + 0.014 * S, paperH + 0.014 * S, L.paperThick, 0.003 * S, 1, 2.6);
    const cornerPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.056 * S, L.frameD + 0.012 * S, 0.005 * S, 1, 2.5));
    const hingeKnuckleGeo = makeLatheProfile([
        [0, 0], [L.rHinge, 0], [L.rHinge * 1.15, 0.010 * S],
        [L.rHinge * 1.15, 0.058 * S], [L.rHinge, 0.068 * S], [0, 0.068 * S]
    ], 10);
    const hingeLeafGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.056 * S, L.frameD + 0.010 * S, 0.004 * S, 1, 2.5));

    const buildShojiPanel = (prefix, parentNode, centerX, artMat) => {
        const panelGrp = makeGroup(`${prefix}_panel_group`);
        panelGrp.position.set(centerX, 0, 0);
        parentNode.add(panelGrp);

        // Left & right vertical stiles + sculpted feet & brass caps
        for (const sgn of [-1, 1]) {
            const sideTag = sgn > 0 ? 'l' : 'r';
            const sx = sgn * (L.panelW * 0.5 - L.stileW * 0.5);
            const stile = markNamedPart(makeMesh(`${prefix}_stile_${sideTag}`, stileGeo, matWood));
            stile.position.set(sx, L.footH * 0.4 + (L.screenH - L.footH * 0.4) * 0.5, 0);
            const foot = makeMesh(`${prefix}_foot_${sideTag}`, footGeo, matDarkWood);
            foot.position.set(sx, 0, 0);
            const cap = makeMesh(`${prefix}_foot_cap_${sideTag}`, ferruleGeo, matBrass);
            cap.position.set(sx, 0, 0);
            panelGrp.add(stile, foot, cap);
        }

        // Top header, bottom rail, mid kick-rail
        const topRail = markNamedPart(makeMesh(`${prefix}_top_rail`, topRailGeo, matWood));
        topRail.position.set(0, L.screenH - L.topRailH * 0.5, 0);
        const botRail = makeMesh(`${prefix}_bot_rail`, botRailGeo, matWood);
        botRail.position.set(0, L.footH + L.botRailH * 0.5, 0);
        const midRail = makeMesh(`${prefix}_mid_rail`, midRailGeo, matWood);
        midRail.position.set(0, kickTopY + L.botRailH * 0.34, 0);
        panelGrp.add(topRail, botRail, midRail);

        // Front & back recessed wainscoting kick-plates (koshi-ita) for 4-view richness
        const kickCenterY = kickBotY + L.kickH * 0.5;
        const kickFront = makeMesh(`${prefix}_kick_front`, kickPanelGeo, matDarkWood);
        kickFront.position.set(0, kickCenterY, 0.0085 * S);
        const kickBack = makeMesh(`${prefix}_kick_back`, kickPanelGeo, matDarkWood);
        kickBack.rotation.y = Math.PI;
        kickBack.position.set(0, kickCenterY, -0.0085 * S);
        panelGrp.add(kickFront, kickBack);

        // Translucent rice paper sheet
        const paperCenterY = paperBotY + paperH * 0.5;
        const paperMesh = markNamedPart(makeMesh(`${prefix}_washi_paper`, paperGeo, matPaper));
        paperMesh.position.set(0, paperCenterY, 0);
        panelGrp.add(paperMesh);

        // Sumi-e ink painting decal on front (+Z) face of washi paper
        mountSurfaceDecal(`${prefix}_ink_art`, paperMesh, artMat, [innerW * 0.92, paperH * 0.90], {
            face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: panelGrp
        });

        // Brass corner brackets (kanagu) at top-left, top-right, bottom-left, bottom-right
        for (const sx of [-1, 1]) {
            const bx = sx * (L.panelW * 0.5 - 0.028 * S);
            const topBracket = makeMesh(`${prefix}_bracket_top_${sx > 0 ? 'l' : 'r'}`, cornerPlateGeo, matBrass);
            topBracket.position.set(bx, L.screenH - 0.028 * S, 0);
            const botBracket = makeMesh(`${prefix}_bracket_bot_${sx > 0 ? 'l' : 'r'}`, cornerPlateGeo, matBrass);
            botBracket.position.set(bx, L.footH + 0.032 * S, 0);
            panelGrp.add(topBracket, botBracket);
        }

        // Lattice mullions (structure knob adds/removes geometry cleanly on both +Z and -Z)
        const mullionZ = L.paperThick * 0.5 + L.mullionD * 0.42;
        const hBarGeo = makeRoundedBox(innerW + 0.010 * S, L.mullionW, L.mullionD, 0.003 * S, 1, 2.5);
        const vBarGeo = makeRoundedBox(L.mullionW, paperH + 0.008 * S, L.mullionD, 0.003 * S, 1, 2.5);
        const transomBarGeo = makeRoundedBox(L.mullionW * 0.85, L.transomH + 0.008 * S, L.mullionD, 0.003 * S, 1, 2.5);

        if (latticeStyle === 'minimal_zen') {
            // Minimalist: single transom rail + 2 serene horizontal bars
            for (const sz of [-1, 1]) {
                const zTag = sz > 0 ? 'f' : 'b';
                const tr = makeMesh(`${prefix}_zen_transom_${zTag}`, hBarGeo, matWood);
                tr.position.set(0, transomY, sz * mullionZ);
                const lowBar = makeMesh(`${prefix}_zen_low_${zTag}`, hBarGeo, matWood);
                lowBar.position.set(0, paperBotY + paperH * 0.28, sz * mullionZ);
                panelGrp.add(tr, lowBar);
            }
        } else {
            // Kumiko grid (and diamond_crest base): 4 horizontal rails + 2 vertical mullions + transom slats
            const hRows = 4;
            for (const sz of [-1, 1]) {
                const zTag = sz > 0 ? 'f' : 'b';
                for (let r = 1; r <= hRows; r++) {
                    const hy = paperBotY + (paperH - L.transomH) * (r / (hRows + 0.25));
                    const hb = makeMesh(`${prefix}_kumiko_h_${r}_${zTag}`, hBarGeo, matWood);
                    hb.position.set(0, hy, sz * mullionZ);
                    panelGrp.add(hb);
                }
                const tr = makeMesh(`${prefix}_transom_rail_${zTag}`, hBarGeo, matWood);
                tr.position.set(0, transomY, sz * (mullionZ + 0.002 * S));
                panelGrp.add(tr);

                for (const vxFrac of [-0.18, 0.18]) {
                    const vTag = vxFrac > 0 ? 'l' : 'r';
                    const vb = makeMesh(`${prefix}_kumiko_v_${vTag}_${zTag}`, vBarGeo, matWood);
                    vb.position.set(innerW * vxFrac, paperCenterY, sz * (mullionZ + 0.002 * S));
                    panelGrp.add(vb);
                }

                // Vertical ranma slats inside upper transom
                for (let t = -2; t <= 2; t++) {
                    const tb = makeMesh(`${prefix}_ranma_${t + 3}_${zTag}`, transomBarGeo, matDarkWood);
                    tb.position.set(innerW * (t * 0.16), transomY + L.transomH * 0.5, sz * mullionZ);
                    panelGrp.add(tb);
                }
            }

            if (latticeStyle === 'diamond_crest') {
                // Sculpted diamond kumiko medallion in the upper-center bay + crown finial bar
                const dCy = paperBotY + (paperH - L.transomH) * 0.62;
                const dRx = innerW * 0.17;
                const dRy = 0.12 * S;
                for (const sz of [-1, 1]) {
                    const zPos = sz * (mullionZ + 0.004 * S);
                    const zTag = sz > 0 ? 'f' : 'b';
                    const pts = [
                        [0, dCy + dRy, zPos], [dRx, dCy, zPos],
                        [0, dCy - dRy, zPos], [-dRx, dCy, zPos]
                    ];
                    for (let i = 0; i < 4; i++) {
                        makeStrutBetween(`${prefix}_diamond_${i}_${zTag}`, pts[i], pts[(i + 1) % 4], 0.006 * S, matBrass, {
                            parent: panelGrp, embed: 0.004 * S
                        });
                    }
                }
                const crestCap = makeMesh(`${prefix}_crown_crest`, bakeConvexEdgeHighlight(makeRoundedBox(L.panelW * 0.55, 0.024 * S, L.frameD * 0.72, 0.006 * S, 2, smooth)), matDarkWood);
                crestCap.position.set(0, L.screenH + 0.010 * S, 0);
                panelGrp.add(crestCap);
            }
        }

        hBarGeo.dispose();
        vBarGeo.dispose();
        transomBarGeo.dispose();
        return panelGrp;
    };

    // 1. Center Static Panel on animGroup
    const centerPanel = buildShojiPanel('center', animGroup, 0, matArtCenter);

    // 2. Left & Right Articulated Wing Panels via zeroed hinge pivots + offset groups
    const foldRad = THREE.MathUtils.degToRad(L.foldDeg);
    const doorLPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [L.panelW * 0.5 + L.hingeGap, 0, 0], {
        role: 'wing_hinge_l', kind: 'rigid_pivot', axes: ['y'],
        limitsDeg: { y: [-75, 45] }, defaultOpenRatio: openAmount
    }));
    const doorLOff = makeOffsetGroup(doorLPivot, 'door_l_fold_offset', { rot: [0, -foldRad, 0] });
    const leftPanel = buildShojiPanel('wing_l', doorLOff, L.panelW * 0.5 + L.hingeGap, matArtLeft);

    const doorRPivot = markNamedPart(mountPivotAtLocal('door_r_pivot', animGroup, [-L.panelW * 0.5 - L.hingeGap, 0, 0], {
        role: 'wing_hinge_r', kind: 'rigid_pivot', axes: ['y'],
        limitsDeg: { y: [-45, 75] }, defaultOpenRatio: openAmount
    }));
    const doorROff = makeOffsetGroup(doorRPivot, 'door_r_fold_offset', { rot: [0, foldRad, 0] });
    const rightPanel = buildShojiPanel('wing_r', doorROff, -L.panelW * 0.5 - L.hingeGap, matArtRight);

    // 3. Sculpted Brass Barrel Hinges bridging center stiles to wings
    const hingeHeights = [0.24 * S, L.screenH * 0.52, L.screenH - 0.22 * S];
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const hx = sgn * (L.panelW * 0.5 + L.hingeGap);
        for (let i = 0; i < hingeHeights.length; i++) {
            const hy = hingeHeights[i];
            const knuckle = makeMesh(`hinge_knuckle_${tag}_${i + 1}`, hingeKnuckleGeo, matBrass);
            knuckle.position.set(hx, hy - 0.034 * S, 0);
            const leaf = makeMesh(`hinge_leaf_${tag}_${i + 1}`, hingeLeafGeo, matBrass);
            leaf.position.set(hx - sgn * 0.022 * S, hy, 0);
            animGroup.add(knuckle, leaf);
        }
    }

    // 4. Hero Asymmetric Focal Accent #1: Hanging Silk Kumihimo Tassel on center-left upper stile
    const hookX = L.panelW * 0.5 - L.stileW * 0.5;
    const hookY = L.screenH - 0.14 * S;
    const hookZ = L.frameD * 0.5 + 0.012 * S;
    const hookRing = makeMesh('tassel_brass_hook', makeRoundedBox(0.016 * S, 0.022 * S, 0.026 * S, 0.005 * S, 1, 2.5), matBrass);
    hookRing.position.set(hookX, hookY, hookZ - 0.006 * S);
    animGroup.add(hookRing);
    makeStrutBetween('tassel_silk_cord', [hookX, hookY - 0.006 * S, hookZ], [hookX, hookY - 0.095 * S, hookZ], 0.004 * S, matSilk, { parent: animGroup, embed: 0.004 * S });
    const beadGeo = makeLatheProfile([[0, 0], [0.014 * S, 0.012 * S], [0.014 * S, 0.022 * S], [0, 0.034 * S]], 10);
    const tasselBead = makeMesh('tassel_knot_bead', beadGeo, matBrass);
    tasselBead.position.set(hookX, hookY - 0.125 * S, hookZ);
    const skirtGeo = makeLatheProfile([[0, 0], [0.022 * S, 0], [0.016 * S, 0.085 * S], [0.009 * S, 0.11 * S], [0, 0.11 * S]], 10);
    const tasselSkirt = markNamedPart(makeMesh('tassel_silk_skirt', skirtGeo, matSilk));
    tasselSkirt.position.set(hookX, hookY - 0.232 * S, hookZ);
    animGroup.add(tasselBead, tasselSkirt);
    beadGeo.dispose();
    skirtGeo.dispose();

    // 5. Hero Asymmetric Focal Accent #2: Compact Floor Andon Paper Lantern (localized night glow <= 10%)
    const andonGrp = makeGroup('floor_andon_lantern');
    andonGrp.position.set(L.lanternX, 0, L.lanternZ);
    andonGrp.rotation.y = 0.22;
    animGroup.add(andonGrp);

    const andonBase = markNamedPart(makeMesh('andon_base_plinth', bakeConvexEdgeHighlight(makeRoundedBox(L.lanternW, 0.032 * S, L.lanternW, 0.008 * S, 2, smooth)), matDarkWood));
    andonBase.position.set(0, 0.016 * S, 0);
    const andonCap = makeMesh('andon_top_frame', bakeConvexEdgeHighlight(makeRoundedBox(L.lanternW + 0.012 * S, 0.022 * S, L.lanternW + 0.012 * S, 0.006 * S, 2, smooth)), matDarkWood);
    andonCap.position.set(0, L.lanternH - 0.011 * S, 0);
    const andonCore = markNamedPart(makeMesh('andon_paper_core', makeRoundedBox(L.lanternW * 0.78, L.lanternH - 0.044 * S, L.lanternW * 0.78, 0.010 * S, 2, 2.4), matGlow, false));
    andonCore.position.set(0, L.lanternH * 0.5, 0);
    andonGrp.add(andonBase, andonCap, andonCore);

    const postOffset = L.lanternW * 0.43;
    const postGeo = makeRoundedBox(0.014 * S, L.lanternH - 0.016 * S, 0.014 * S, 0.004 * S, 1, 2.5);
    for (const px of [-1, 1]) {
        for (const pz of [-1, 1]) {
            const post = makeMesh(`andon_post_${px > 0 ? 'l' : 'r'}_${pz > 0 ? 'f' : 'b'}`, postGeo, matWood);
            post.position.set(px * postOffset, L.lanternH * 0.5, pz * postOffset);
            andonGrp.add(post);
        }
    }
    postGeo.dispose();

    // Dispose shared template geometries
    stileGeo.dispose();
    topRailGeo.dispose();
    botRailGeo.dispose();
    midRailGeo.dispose();
    footGeo.dispose();
    ferruleGeo.dispose();
    kickPanelGeo.dispose();
    paperGeo.dispose();
    cornerPlateGeo.dispose();
    hingeKnuckleGeo.dispose();
    hingeLeafGeo.dispose();

    // 6. Sockets & Analytical Colliders (1 per wing for tight folding envelope)
    addSocket('top_stack', animGroup, [0, L.screenH, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('interior_socket', animGroup, [0, 0, 0.28 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup', 'vfx_status'] });

    addAutoCollider(centerPanel, { name: 'col_screen_center', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(leftPanel, { name: 'col_screen_wing_l', type: 'box', parentNode: doorLOff, layer: 'prop' });
    addAutoCollider(rightPanel, { name: 'col_screen_wing_r', type: 'box', parentNode: doorROff, layer: 'prop' });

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