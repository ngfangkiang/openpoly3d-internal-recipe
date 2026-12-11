// Asset: japanese_folding_screen | Pack: interior | OpenPoly3D V1.0 Recipe
// Traditional 3-panel Japanese Byobu & Shoji folding room divider with brass hinges,
// painted gold-leaf ink-wash panels, upper kumiko lattice, and optional chochin lantern sconces.

export const meta = {
    id: 'japanese_folding_screen',
    name: 'Japanese Folding Screen',
    pack: 'interior',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.95, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['room_divider', 'foldable_wings', 'ambient_lantern'],
    sceneTags: ['japanese', 'screen', 'byobu', 'shoji', 'furniture', 'interior', 'wood', 'vinyl_chibi'],
    region: ['east_asia', 'japan'],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'lacquer_gold', options: ['lacquer_gold', 'hinoki_sakura', 'matcha_indigo'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        panelHeight: { type: 'number', group: 'proportion', default: 1.65, min: 1.35, max: 1.90, step: 0.10 },
        crownStyle: { type: 'select', group: 'structure', default: 'lantern_ranma', options: ['lantern_ranma', 'carved_ranma', 'minimal_shoji'] },
        openAmount: { type: 'number', group: 'state', default: 0.4, min: 0.0, max: 1.0, step: 0.1 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Lacquer Gold Byobu', values: { colorway: 'lacquer_gold', accentColor: '', panelHeight: 1.65, crownStyle: 'lantern_ranma', openAmount: 0.4, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Hinoki Shoji', values: { colorway: 'hinoki_sakura', accentColor: '', panelHeight: 1.35, crownStyle: 'minimal_shoji', openAmount: 0.2, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Grand Palace Screen', values: { colorway: 'lacquer_gold', accentColor: '', panelHeight: 1.85, crownStyle: 'lantern_ranma', openAmount: 0.8, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Evening Tea Room', values: { colorway: 'matcha_indigo', accentColor: '#FF9E2C', panelHeight: 1.65, crownStyle: 'lantern_ranma', openAmount: 0.3, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Sakura Carved Ranma', values: { colorway: 'hinoki_sakura', accentColor: '#FF3B6B', panelHeight: 1.55, crownStyle: 'carved_ranma', openAmount: 0.6, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['japanese_low_chabudai_table', 'tatami_floor_cushion_set', 'paper_andon_floor_lamp', 'bonsai_display_stand'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['lacquer_gold', 'hinoki_sakura', 'matcha_indigo'], 'lacquer_gold');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const panelHeight = clamp(options.panelHeight, 1.35, 1.90, 1.65);
    const crownStyle = pick(options.crownStyle, ['lantern_ranma', 'carved_ranma', 'minimal_shoji'], 'lantern_ranma');
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.4);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, panelHeight, crownStyle, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        lacquer_gold: {
            frame: '#2B2320', kick: '#463228', washi: '#F6E8C8', silk: '#B8333A',
            brass: '#D4A24C', glow: '#FF9E2C', artBg: '#F4DFB0', artInk: '#2B2624', artAccent: '#C93B4B', artGold: '#D6A442'
        },
        hinoki_sakura: {
            frame: '#B88754', kick: '#966A3E', washi: '#FAF3E6', silk: '#D66D7C',
            brass: '#CFA052', glow: '#FFB86C', artBg: '#FAF0E0', artInk: '#4A3C36', artAccent: '#E06C88', artGold: '#E0B45A'
        },
        matcha_indigo: {
            frame: '#4F3A28', kick: '#3A2A1E', washi: '#EFECE0', silk: '#2D4B6E',
            brass: '#B8924C', glow: '#FF9E2C', artBg: '#EAE6D5', artInk: '#223347', artAccent: '#547A56', artGold: '#C69D4E'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.lacquer_gold;
    const glowHex = resolveHex(accentColor, pal.glow);

    const hasCarvedRanma = crownStyle === 'lantern_ranma' || crownStyle === 'carved_ranma';
    const hasLanterns = crownStyle === 'lantern_ranma';
    const wingAngleDeg = 55 - openAmount * 45;
    const wingAngleRad = THREE.MathUtils.degToRad(wingAngleDeg);

    const L = strictLayout({
        S,
        panelW: 0.54 * S,
        panelH: panelHeight * S,
        frameD: 0.038 * S,
        stileW: 0.040 * S,
        railH: 0.042 * S,
        footH: 0.042 * S,
        footD: 0.064 * S,
        hingeGap: 0.010 * S,
        kickH: panelHeight * 0.19 * S,
        transomH: panelHeight * 0.15 * S,
        paperD: 0.012 * S,
        kumikoD: 0.008 * S,
        kumikoW: 0.012 * S,
        rHinge: 0.009 * S,
        crestH: hasCarvedRanma ? 0.085 * S : 0,
        smooth: roleProfile.smoothness || 2.35
    });

    const innerW = L.panelW - L.stileW * 2;
    const kickBotY = L.footH + L.railH;
    const kickTopY = kickBotY + L.kickH;
    const transomTopY = L.panelH - L.railH;
    const transomBotY = transomTopY - L.transomH;
    const artBotY = kickTopY + L.railH * 0.85;
    const artTopY = transomBotY - L.railH * 0.85;
    const artH = Math.max(0.28 * S, artTopY - artBotY);
    const artMidY = (artBotY + artTopY) * 0.5;
    const kickMidY = (kickBotY + kickTopY) * 0.5;
    const transomMidY = (transomBotY + transomTopY) * 0.5;

    const matFrame = makeMat('mat_screen_frame', 'wood_natural', {
        color: pal.frame, roughness: 0.68, metalness: 0.03, weathering: 'subtle'
    });
    const matKick = makeMat('mat_screen_kick', 'secondary_trim', {
        color: pal.kick, roughness: 0.74, metalness: 0.02, microKind: 'wood'
    });
    const matWashi = makeMat('mat_screen_washi', 'cloth_accent', {
        color: pal.washi, roughness: 0.88, metalness: 0.0, microKind: 'cloth'
    });
    const matSilk = makeMat('mat_screen_silk', 'cloth_accent', {
        color: pal.silk, roughness: 0.80, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matBrass = makeMat('mat_screen_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matLanternGlow = makeMat('mat_screen_lantern_glow', 'emissive_core', {
        color: glowHex, roughness: 0.20, metalness: 0.02,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const drawFrontPanelArt = (panelIndex) => makeCanvasDecal(`decal_byobu_front_${panelIndex}`, (ctx, w, h) => {
        ctx.fillStyle = pal.artBg;
        ctx.fillRect(0, 0, w, h);

        // Silk brocade border inset
        ctx.strokeStyle = pal.silk;
        ctx.lineWidth = Math.round(w * 0.055);
        ctx.strokeRect(w * 0.028, h * 0.028, w * 0.944, h * 0.944);
        ctx.strokeStyle = pal.artGold;
        ctx.lineWidth = Math.round(w * 0.014);
        ctx.strokeRect(w * 0.068, h * 0.055, w * 0.864, h * 0.89);

        // Gold leaf mist bands
        const grad = ctx.createLinearGradient(0, 0, w, h);
        grad.addColorStop(0, 'rgba(214, 164, 66, 0.34)');
        grad.addColorStop(0.45, 'rgba(214, 164, 66, 0.08)');
        grad.addColorStop(1, 'rgba(214, 164, 66, 0.28)');
        ctx.fillStyle = grad;
        ctx.fillRect(w * 0.08, h * 0.07, w * 0.84, h * 0.86);

        // Rolling golden cloud scallops
        ctx.fillStyle = pal.artGold;
        ctx.globalAlpha = 0.42;
        const cloudY = panelIndex === 1 ? h * 0.22 : (panelIndex === 0 ? h * 0.28 : h * 0.18);
        ctx.beginPath();
        ctx.ellipse(w * 0.32, cloudY, w * 0.24, h * 0.055, 0, 0, Math.PI * 2);
        ctx.ellipse(w * 0.62, cloudY + h * 0.03, w * 0.26, h * 0.048, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.globalAlpha = 1.0;

        if (panelIndex === 1) {
            // Center panel: Crimson sun + Mount Fuji ink-wash silhouette
            ctx.fillStyle = pal.artAccent;
            ctx.beginPath();
            ctx.arc(w * 0.62, h * 0.30, w * 0.14, 0, Math.PI * 2);
            ctx.fill();

            ctx.fillStyle = pal.artInk;
            ctx.beginPath();
            ctx.moveTo(w * 0.10, h * 0.78);
            ctx.quadraticCurveTo(w * 0.36, h * 0.56, w * 0.44, h * 0.44);
            ctx.lineTo(w * 0.56, h * 0.44);
            ctx.quadraticCurveTo(w * 0.64, h * 0.56, w * 0.90, h * 0.78);
            ctx.closePath();
            ctx.fill();

            ctx.fillStyle = '#FFFDF7';
            ctx.beginPath();
            ctx.moveTo(w * 0.44, h * 0.44);
            ctx.lineTo(w * 0.56, h * 0.44);
            ctx.lineTo(w * 0.61, h * 0.54);
            ctx.lineTo(w * 0.53, h * 0.50);
            ctx.lineTo(w * 0.47, h * 0.55);
            ctx.lineTo(w * 0.39, h * 0.53);
            ctx.closePath();
            ctx.fill();
        } else {
            // Side panels: Sweeping pine / sakura ink branch + blossoms
            ctx.strokeStyle = pal.artInk;
            ctx.lineWidth = Math.round(w * 0.026);
            ctx.lineCap = 'round';
            ctx.beginPath();
            if (panelIndex === 0) {
                ctx.moveTo(w * 0.10, h * 0.66);
                ctx.quadraticCurveTo(w * 0.45, h * 0.54, w * 0.82, h * 0.36);
            } else {
                ctx.moveTo(w * 0.90, h * 0.62);
                ctx.quadraticCurveTo(w * 0.55, h * 0.48, w * 0.18, h * 0.34);
            }
            ctx.stroke();

            const blossoms = panelIndex === 0
                ? [[0.34, 0.56], [0.52, 0.46], [0.68, 0.42], [0.78, 0.35], [0.46, 0.60]]
                : [[0.66, 0.52], [0.48, 0.44], [0.32, 0.39], [0.22, 0.33], [0.54, 0.57]];
            for (const [bx, by] of blossoms) {
                ctx.fillStyle = pal.artAccent;
                ctx.beginPath();
                ctx.arc(w * bx, h * by, w * 0.048, 0, Math.PI * 2);
                ctx.fill();
                ctx.fillStyle = pal.artGold;
                ctx.beginPath();
                ctx.arc(w * bx, h * by, w * 0.016, 0, Math.PI * 2);
                ctx.fill();
            }
        }

        // Artist red hanko seal on lower corner
        if (panelIndex === 2) {
            ctx.fillStyle = '#B8333A';
            ctx.fillRect(w * 0.72, h * 0.79, w * 0.11, h * 0.075);
            ctx.fillStyle = '#FFF6E5';
            ctx.font = `bold ${Math.round(w * 0.055)}px serif`;
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillText('和', w * 0.775, h * 0.828, w * 0.09);
        }
    }, { width: 256, height: 512, roughness: 0.76, metalness: 0.05, transparent: false });

    const decalBackArt = makeCanvasDecal('decal_byobu_back', (ctx, w, h) => {
        ctx.fillStyle = pal.washi;
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = pal.silk;
        ctx.lineWidth = Math.round(w * 0.045);
        ctx.strokeRect(w * 0.025, h * 0.025, w * 0.95, h * 0.95);
        // Subtle seigaiha wave pattern on back
        ctx.strokeStyle = pal.artGold;
        ctx.globalAlpha = 0.36;
        ctx.lineWidth = 2;
        const stepX = w / 5;
        const stepY = h / 12;
        for (let row = 1; row < 12; row++) {
            const xOff = (row % 2) * (stepX * 0.5);
            for (let col = 0; col <= 5; col++) {
                const cx = col * stepX + xOff;
                const cy = row * stepY;
                for (let r = 1; r <= 3; r++) {
                    ctx.beginPath();
                    ctx.arc(cx, cy, r * (stepX * 0.16), Math.PI, 0);
                    ctx.stroke();
                }
            }
        }
        ctx.globalAlpha = 1.0;
    }, { width: 256, height: 512, roughness: 0.84, metalness: 0.02, transparent: false });

    const frontDecals = [drawFrontPanelArt(0), drawFrontPanelArt(1), drawFrontPanelArt(2)];

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.lacquer_gold;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_screen_frame) matByName.mat_screen_frame.color.set(p.frame);
        if (matByName.mat_screen_kick) matByName.mat_screen_kick.color.set(p.kick);
        if (matByName.mat_screen_washi) matByName.mat_screen_washi.color.set(p.washi);
        if (matByName.mat_screen_silk) matByName.mat_screen_silk.color.set(p.silk);
        if (matByName.mat_screen_brass) matByName.mat_screen_brass.color.set(p.brass);
        if (matByName.mat_screen_lantern_glow) {
            matByName.mat_screen_lantern_glow.color.set(g);
            setDayEmissive(matByName.mat_screen_lantern_glow, g, 0.22);
            setNightEmissive(matByName.mat_screen_lantern_glow, g, 1.55);
        }
    });

    const stileGeo = makeRoundedBox(L.stileW, L.panelH - L.footH, L.frameD, 0.008 * S, 2, L.smooth);
    const railGeo = makeRoundedBox(innerW + 0.012 * S, L.railH, L.frameD - 0.004 * S, 0.007 * S, 2, L.smooth);
    const midRailGeo = makeRoundedBox(innerW + 0.012 * S, L.railH * 0.82, L.frameD - 0.004 * S, 0.006 * S, 2, L.smooth);
    const footGeo = makeRoundedBox(L.stileW + 0.014 * S, L.footH + 0.008 * S, L.footD, 0.009 * S, 2, L.smooth);
    const kickGeo = makeRecessedPanel(innerW + 0.006 * S, L.kickH + 0.006 * S, 0.014 * S, 0.024 * S, 0.007 * S, 0.004 * S);
    const artCoreGeo = makeRoundedBox(innerW + 0.004 * S, artH + 0.004 * S, L.paperD, 0.003 * S, 1, 2.4);
    const transomCoreGeo = makeRoundedBox(innerW + 0.004 * S, L.transomH + 0.004 * S, L.paperD * 0.85, 0.003 * S, 1, 2.4);
    const cornerCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.stileW + 0.008 * S, L.railH + 0.008 * S, L.frameD + 0.006 * S, 0.006 * S, 2, 2.5));
    const kumikoVGeo = makeRoundedBox(L.kumikoW, L.transomH - 0.006 * S, L.kumikoD, 0.002 * S, 1, 2.5);
    const kumikoHGeo = makeRoundedBox(innerW - 0.006 * S, L.kumikoW, L.kumikoD + 0.004 * S, 0.002 * S, 1, 2.5);

    const buildScreenPanel = (parent, prefix, xCenter, panelIdx) => {
        const grp = new THREE.Group();
        grp.name = `${prefix}_assembly`;
        grp.position.set(xCenter, 0, 0);
        parent.add(grp);

        // Vertical stiles & sled feet
        for (const sx of [-1, 1]) {
            const sideTag = sx > 0 ? 'l' : 'r';
            const sxPos = sx * (L.panelW * 0.5 - L.stileW * 0.5);
            const stile = markNamedPart(makeMesh(`${prefix}_stile_${sideTag}`, stileGeo, matFrame));
            stile.position.set(sxPos, L.footH + (L.panelH - L.footH) * 0.5, 0);
            const foot = makeMesh(`${prefix}_foot_${sideTag}`, footGeo, matFrame);
            foot.position.set(sxPos, L.footH * 0.5, 0);
            const capTop = makeMesh(`${prefix}_kanagu_top_${sideTag}`, cornerCapGeo, matBrass);
            capTop.position.set(sxPos, L.panelH - L.railH * 0.5, 0);
            const capBot = makeMesh(`${prefix}_kanagu_bot_${sideTag}`, cornerCapGeo, matBrass);
            capBot.position.set(sxPos, L.footH + L.railH * 0.5, 0);
            grp.add(stile, foot, capTop, capBot);
        }

        // Horizontal rails (bottom, kick-top, transom-bot, top)
        const railPositions = [
            ['bot', L.footH + L.railH * 0.5, railGeo],
            ['kick_top', kickTopY + L.railH * 0.42, midRailGeo],
            ['transom_bot', transomBotY - L.railH * 0.42, midRailGeo],
            ['top', L.panelH - L.railH * 0.5, railGeo]
        ];
        for (const [rTag, ry, rGeo] of railPositions) {
            const rail = makeMesh(`${prefix}_rail_${rTag}`, rGeo, matFrame);
            rail.position.set(0, ry, 0);
            grp.add(rail);
        }

        // Lower double-sided recessed wainscoting (separated in Z to avoid coplanar overlap)
        const kickF = makeMesh(`${prefix}_kick_front`, kickGeo, matKick);
        kickF.position.set(0, kickMidY, 0.009 * S);
        const kickB = makeMesh(`${prefix}_kick_back`, kickGeo, matKick);
        kickB.rotation.y = Math.PI;
        kickB.position.set(0, kickMidY, -0.009 * S);
        grp.add(kickF, kickB);

        // Main painted Byobu panel core + unobstructed front/back surface decals
        const artCore = markNamedPart(makeMesh(`${prefix}_byobu_core`, artCoreGeo, matWashi));
        artCore.position.set(0, artMidY, 0);
        grp.add(artCore);

        const decalW = innerW * 0.96;
        const decalH = artH * 0.96;
        mountSurfaceDecal(`${prefix}_art_front`, artCore, frontDecals[panelIdx], [decalW, decalH], {
            face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: grp
        });
        mountSurfaceDecal(`${prefix}_art_back`, artCore, decalBackArt, [decalW, decalH], {
            face: '-z', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: grp
        });

        // Upper Shoji transom core + dual-sided Kumiko lattice grid
        const transomCore = makeMesh(`${prefix}_transom_washi`, transomCoreGeo, matWashi);
        transomCore.position.set(0, transomMidY, 0);
        grp.add(transomCore);

        for (const sz of [-1, 1]) {
            const zTag = sz > 0 ? 'f' : 'b';
            const zKumiko = sz * (L.paperD * 0.425 + L.kumikoD * 0.5 + 0.002 * S);
            const hBar = makeMesh(`${prefix}_kumiko_h_${zTag}`, kumikoHGeo, matFrame);
            hBar.position.set(0, transomMidY, zKumiko);
            grp.add(hBar);
            for (const frac of [-0.28, 0, 0.28]) {
                const vBar = makeMesh(`${prefix}_kumiko_v_${zTag}_${Math.round((frac + 1) * 10)}`, kumikoVGeo, matFrame);
                vBar.position.set(innerW * frac, transomMidY, zKumiko);
                grp.add(vBar);
            }
        }

        // Optional carved Ranma crown rail & brass crest finial
        if (hasCarvedRanma) {
            const crownBar = makeMesh(`${prefix}_ranma_crown`, makeRoundedBox(L.panelW + 0.02 * S, 0.028 * S, L.frameD + 0.008 * S, 0.008 * S, 2, L.smooth), matFrame);
            crownBar.position.set(0, L.panelH + L.crestH * 0.62, 0);
            const crestMedallion = makeMesh(`${prefix}_ranma_crest`, bakeConvexEdgeHighlight(makeRoundedBox(0.095 * S, L.crestH * 0.56, 0.022 * S, 0.006 * S, 2, 2.4)), matBrass);
            crestMedallion.position.set(0, L.panelH + L.crestH * 0.28, 0);
            grp.add(crownBar, crestMedallion);
            for (const sx of [-1, 1]) {
                const strut = makeMesh(`${prefix}_ranma_post_${sx > 0 ? 'l' : 'r'}`, makeRoundedBox(0.024 * S, L.crestH * 0.65, 0.024 * S, 0.005 * S, 1, 2.5), matFrame);
                strut.position.set(sx * (L.panelW * 0.34), L.panelH + L.crestH * 0.30, 0);
                grp.add(strut);
            }
        }

        return grp;
    };

    // 1. Center panel anchored on animGroup
    const centerPanel = buildScreenPanel(animGroup, 'screen_center', 0, 1);

    // 2. Left & Right articulated wing pivots (zeroed rest pose, preview fold sunk in makeOffsetGroup)
    const hingeX = L.panelW * 0.5 + L.hingeGap * 0.5;
    const doorLPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [hingeX, 0, 0], {
        role: 'wing_fold_l', kind: 'rigid_pivot', axes: ['y'],
        limitsDeg: { y: [-85, 85] }, defaultOpenRatio: openAmount
    }));
    const doorLOff = makeOffsetGroup(doorLPivot, 'door_l_fold_offset', { rot: [0, -wingAngleRad, 0] });
    buildScreenPanel(doorLOff, 'screen_wing_l', L.panelW * 0.5 + L.hingeGap * 0.5, 0);

    const doorRPivot = markNamedPart(mountPivotAtLocal('door_r_pivot', animGroup, [-hingeX, 0, 0], {
        role: 'wing_fold_r', kind: 'rigid_pivot', axes: ['y'],
        limitsDeg: { y: [-85, 85] }, defaultOpenRatio: openAmount
    }));
    const doorROff = makeOffsetGroup(doorRPivot, 'door_r_fold_offset', { rot: [0, wingAngleRad, 0] });
    buildScreenPanel(doorROff, 'screen_wing_r', -(L.panelW * 0.5 + L.hingeGap * 0.5), 2);

    // 3. Sculpted brass barrel hinges bridging center panel and wings
    const hingeBarrelGeo = makeLatheProfile([
        [0, 0], [L.rHinge * 1.15, 0], [L.rHinge * 1.15, 0.012 * S],
        [L.rHinge, 0.014 * S], [L.rHinge, 0.052 * S],
        [L.rHinge * 1.15, 0.054 * S], [L.rHinge * 1.15, 0.066 * S], [0, 0.066 * S]
    ], 10);
    const hingeLeafGeo = makeRoundedBox(0.036 * S, 0.048 * S, L.frameD + 0.008 * S, 0.004 * S, 1, 2.5);
    const hingeYs = [L.footH + 0.14 * S, L.panelH * 0.50, L.panelH - 0.18 * S];
    for (const sgn of [-1, 1]) {
        const hTag = sgn > 0 ? 'l' : 'r';
        for (const [idx, hy] of hingeYs.entries()) {
            const barrel = makeMesh(`screen_hinge_barrel_${hTag}_${idx}`, hingeBarrelGeo, matBrass);
            barrel.position.set(sgn * hingeX, hy - 0.033 * S, 0);
            const leaf = makeMesh(`screen_hinge_leaf_${hTag}_${idx}`, hingeLeafGeo, matBrass);
            leaf.position.set(sgn * (hingeX - 0.016 * S), hy, 0);
            animGroup.add(barrel, leaf);
        }
    }

    // 4. Optional Chochin hanging lantern sconces on center panel (inboard of hinges for zero sweep clip)
    if (hasLanterns) {
        const lanternGeo = makeLatheProfile([
            [0, 0], [0.026 * S, 0.005 * S], [0.056 * S, 0.038 * S],
            [0.064 * S, 0.082 * S], [0.056 * S, 0.126 * S],
            [0.026 * S, 0.158 * S], [0, 0.164 * S]
        ], 14);
        const capGeo = makeLatheProfile([
            [0, 0], [0.032 * S, 0], [0.034 * S, 0.014 * S], [0.022 * S, 0.018 * S], [0, 0.018 * S]
        ], 12);
        const tasselGeo = makeLatheProfile([
            [0, 0], [0.012 * S, 0.004 * S], [0.007 * S, 0.045 * S], [0, 0.052 * S]
        ], 8);

        for (const sgn of [-1, 1]) {
            const lTag = sgn > 0 ? 'l' : 'r';
            const lx = sgn * (L.panelW * 0.34);
            const hookY = L.panelH - L.railH * 0.5;
            const hookCurve = [
                [lx, hookY, 0.010 * S],
                [lx, hookY + 0.045 * S, 0.065 * S],
                [lx, hookY + 0.030 * S, 0.135 * S],
                [lx, hookY - 0.010 * S, 0.145 * S]
            ];
            const hookMesh = markNamedPart(makeMesh(`screen_lantern_hook_${lTag}`, makeTaperedTube(hookCurve, [0.008 * S, 0.007 * S, 0.006 * S, 0.005 * S], 10, 8), matBrass));
            const lanternTopY = hookY - 0.010 * S;
            const body = markNamedPart(makeMesh(`screen_lantern_body_${lTag}`, lanternGeo, matLanternGlow, false));
            body.position.set(lx, lanternTopY - 0.168 * S, 0.145 * S);
            const topCap = makeMesh(`screen_lantern_cap_top_${lTag}`, capGeo, matFrame);
            topCap.position.set(lx, lanternTopY - 0.016 * S, 0.145 * S);
            const botCap = makeMesh(`screen_lantern_cap_bot_${lTag}`, capGeo, matFrame);
            botCap.position.set(lx, lanternTopY - 0.178 * S, 0.145 * S);
            const tassel = makeMesh(`screen_lantern_tassel_${lTag}`, tasselGeo, matSilk);
            tassel.position.set(lx, lanternTopY - 0.226 * S, 0.145 * S);
            animGroup.add(hookMesh, body, topCap, botCap, tassel);
        }
        lanternGeo.dispose();
        capGeo.dispose();
        tasselGeo.dispose();
    }

    stileGeo.dispose();
    railGeo.dispose();
    midRailGeo.dispose();
    footGeo.dispose();
    kickGeo.dispose();
    artCoreGeo.dispose();
    transomCoreGeo.dispose();
    cornerCapGeo.dispose();
    kumikoVGeo.dispose();
    kumikoHGeo.dispose();
    hingeBarrelGeo.dispose();
    hingeLeafGeo.dispose();

    // 5. Sockets & Analytical Colliders
    const topSocketY = L.panelH + (hasCarvedRanma ? L.crestH * 0.78 : 0);
    addSocket('top_stack', animGroup, [0, topSocketY, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('interior_socket', animGroup, [0, 0.02 * S, 0.34 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup', 'vfx_status'] });
    addSocket('slot_1', doorLOff, [L.panelW * 0.5, L.panelH * 0.82, L.frameD * 0.5 + 0.012 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('slot_2', doorROff, [-L.panelW * 0.5, L.panelH * 0.82, L.frameD * 0.5 + 0.012 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider(centerPanel, { name: 'col_screen_center', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(doorLOff, { name: 'col_screen_wing_l', type: 'box', parentNode: doorLOff, layer: 'prop' });
    addAutoCollider(doorROff, { name: 'col_screen_wing_r', type: 'box', parentNode: doorROff, layer: 'prop' });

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