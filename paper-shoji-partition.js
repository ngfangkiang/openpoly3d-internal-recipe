// Asset: paper_shoji_partition | Pack: interior | OpenPoly3D V1.0 Recipe
// 3-panel articulated Japanese shoji folding screen with kumiko lattice, sumi-e art window & hanging chochin lantern.

export const meta = {
    id: 'paper_shoji_partition',
    name: 'Paper Shoji Partition',
    pack: 'interior',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.95, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['room_divider', 'folding_screen', 'privacy_partition', 'ambient_lantern'],
    sceneTags: ['shoji', 'partition', 'screen', 'japanese', 'interior', 'furniture', 'wood', 'paper', 'vinyl_chibi'],
    region: ['east_asia'],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'hinoki_washi', options: ['hinoki_washi', 'lacquer_gold', 'cedar_indigo'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        panelWidth: { type: 'number', group: 'proportion', default: 0.56, min: 0.46, max: 0.68, step: 0.04 },
        hasHangingLantern: { type: 'boolean', group: 'structure', default: true },
        foldAmount: { type: 'number', group: 'state', default: 0.35, min: 0.0, max: 1.0, step: 0.15 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Hinoki Washi Screen', values: { colorway: 'hinoki_washi', accentColor: '', panelWidth: 0.56, hasHangingLantern: true, foldAmount: 0.35, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Folded Cedar Divider', values: { colorway: 'cedar_indigo', accentColor: '', panelWidth: 0.46, hasHangingLantern: false, foldAmount: 0.75, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Grand Lacquer Byobu', values: { colorway: 'lacquer_gold', accentColor: '', panelWidth: 0.68, hasHangingLantern: true, foldAmount: 0.15, nightMode: false, scale: 1.12 } },
        night_or_state: { label: 'Evening Lantern Glow', values: { colorway: 'hinoki_washi', accentColor: '#FF9E2C', panelWidth: 0.56, hasHangingLantern: true, foldAmount: 0.35, nightMode: true, scale: 1.02 } },
        alt_silhouette: { label: 'Minimal Lacquer Screen', values: { colorway: 'lacquer_gold', accentColor: '#D4A24C', panelWidth: 0.62, hasHangingLantern: false, foldAmount: 0.50, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['low_tatami_chabudai', 'floor_zabuton_cushion', 'bamboo_tea_cabinet', 'andon_paper_floor_lamp'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['hinoki_washi', 'lacquer_gold', 'cedar_indigo'], 'hinoki_washi');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const panelWidth = clamp(options.panelWidth, 0.46, 0.68, 0.56);
    const hasHangingLantern = options.hasHangingLantern !== undefined ? Boolean(options.hasHangingLantern) : true;
    const foldAmount = clamp(options.foldAmount, 0.0, 1.0, 0.35);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, panelWidth, hasHangingLantern, foldAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: 'ergonomic_furniture', sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        hinoki_washi: {
            wood: '#B88753', trim: '#6E4726', paper: '#FBF4E4',
            brass: '#D4A24C', tassel: '#C93B4B', glow: '#FF9E2C', ink: '#3B342E'
        },
        lacquer_gold: {
            wood: '#2B2422', trim: '#5A1F24', paper: '#F7EBD2',
            brass: '#E0B252', tassel: '#C93B4B', glow: '#FFB84D', ink: '#26201D'
        },
        cedar_indigo: {
            wood: '#7A4F2B', trim: '#2E3D52', paper: '#F4F1E8',
            brass: '#B8C4D0', tassel: '#2F6FD6', glow: '#FFAE42', ink: '#27313E'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.hinoki_washi;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        panelW: panelWidth * S,
        panelH: 1.72 * S,
        stileW: 0.044 * S,
        frameD: 0.036 * S,
        crownH: 0.024 * S,
        footH: 0.042 * S,
        sillH: 0.056 * S,
        wainscotH: 0.40 * S,
        midRailH: 0.042 * S,
        transomH: 0.18 * S,
        headerH: 0.050 * S,
        hingeGap: 0.012 * S,
        paperD: 0.004 * S,
        kumikoVertW: 0.014 * S,
        kumikoVertD: 0.014 * S,
        kumikoHorizH: 0.014 * S,
        kumikoHorizD: 0.026 * S,
        foldRad: (foldAmount * 76) * (Math.PI / 180)
    });

    const smooth = clamp(roleProfile.smoothness, 2.2, 2.6, 2.45);
    const matWood = makeMat('mat_shoji_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.72, metalness: 0.02, weathering: 'subtle'
    });
    const matTrim = makeMat('mat_shoji_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.44, metalness: 0.06, weathering: 'none'
    });
    const matPaper = makeMat('mat_shoji_paper', 'cloth_accent', {
        color: pal.paper, roughness: 0.88, metalness: 0.0, microKind: 'cloth',
        aoBottom: 0.90, aoTop: 1.02
    });
    const matBrass = makeMat('mat_shoji_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matTassel = makeMat('mat_shoji_tassel', 'cloth_accent', {
        color: pal.tassel, roughness: 0.78, metalness: 0.0, microKind: 'cloth_fold'
    });
    const matLantern = makeMat('mat_shoji_lantern', 'emissive_core', {
        color: '#FFF3D6', roughness: 0.34, metalness: 0.02,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const sumiDecalMat = makeCanvasDecal('mat_shoji_sumi_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = 'rgba(201, 59, 75, 0.22)';
        ctx.beginPath();
        ctx.arc(w * 0.68, h * 0.26, w * 0.16, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = 'rgba(46, 40, 35, 0.82)';
        ctx.lineCap = 'round';
        ctx.lineWidth = w * 0.024;
        ctx.beginPath();
        ctx.moveTo(w * 0.26, h * 0.94);
        ctx.quadraticCurveTo(w * 0.32, h * 0.54, w * 0.42, h * 0.12);
        ctx.stroke();

        ctx.lineWidth = w * 0.015;
        ctx.beginPath();
        ctx.moveTo(w * 0.52, h * 0.94);
        ctx.quadraticCurveTo(w * 0.56, h * 0.62, w * 0.64, h * 0.32);
        ctx.stroke();

        ctx.fillStyle = 'rgba(46, 40, 35, 0.76)';
        const leaves = [
            [0.36, 0.34, -0.55, 0.14], [0.40, 0.22, 0.38, 0.13],
            [0.30, 0.52, -0.72, 0.15], [0.58, 0.48, 0.52, 0.13],
            [0.62, 0.38, -0.40, 0.12], [0.44, 0.44, 0.48, 0.11]
        ];
        for (const [lx, ly, ang, len] of leaves) {
            ctx.save();
            ctx.translate(w * lx, h * ly);
            ctx.rotate(ang);
            ctx.beginPath();
            ctx.ellipse(w * len * 0.5, 0, w * len * 0.5, w * 0.018, 0, 0, Math.PI * 2);
            ctx.fill();
            ctx.restore();
        }

        ctx.fillStyle = '#C93B4B';
        ctx.fillRect(w * 0.74, h * 0.74, w * 0.12, h * 0.11);
        ctx.fillStyle = '#FBF4E4';
        ctx.font = `bold ${Math.round(w * 0.065)}px serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('和', w * 0.80, h * 0.795, w * 0.10);
    }, { width: 512, height: 512, roughness: 0.86, metalness: 0.0, alphaTest: 0.08 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.hinoki_washi;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_shoji_wood) matByName.mat_shoji_wood.color.set(p.wood);
        if (matByName.mat_shoji_trim) matByName.mat_shoji_trim.color.set(p.trim);
        if (matByName.mat_shoji_paper) matByName.mat_shoji_paper.color.set(p.paper);
        if (matByName.mat_shoji_brass) matByName.mat_shoji_brass.color.set(p.brass);
        if (matByName.mat_shoji_tassel) matByName.mat_shoji_tassel.color.set(p.tassel);
        if (matByName.mat_shoji_lantern) {
            setDayEmissive(matByName.mat_shoji_lantern, g, 0.18);
            setNightEmissive(matByName.mat_shoji_lantern, g, 1.45);
        }
    });

    const innerW = L.panelW - L.stileW * 2;
    const sillTopY = L.footH + L.sillH;
    const wainscotMidY = sillTopY + L.wainscotH * 0.5;
    const midRailY = sillTopY + L.wainscotH + L.midRailH * 0.5;
    const mainBotY = sillTopY + L.wainscotH + L.midRailH;
    const headerBotY = L.panelH - L.headerH;
    const transomRailY = headerBotY - L.transomH - L.midRailH * 0.5;
    const mainTopY = transomRailY - L.midRailH * 0.5;
    const mainH = mainTopY - mainBotY;
    const mainMidY = (mainBotY + mainTopY) * 0.5;
    const transomMidY = headerBotY - L.transomH * 0.5;

    const buildShojiPanel = (prefix, host, xOffset, isCenterHero) => {
        const panelGroup = new THREE.Group();
        panelGroup.name = `${prefix}_panel_group`;
        panelGroup.position.set(xOffset, 0, 0);
        host.add(panelGroup);

        for (const sgn of [-1, 1]) {
            const sideTag = sgn > 0 ? 'l' : 'r';
            const sx = sgn * (L.panelW * 0.5 - L.stileW * 0.5);

            const stile = markNamedPart(makeMesh(
                `${prefix}_stile_${sideTag}`,
                bakeConvexEdgeHighlight(makeRoundedBox(L.stileW, L.panelH - L.footH, L.frameD, 0.007 * S, 2, smooth)),
                matWood
            ));
            stile.position.set(sx, L.footH + (L.panelH - L.footH) * 0.5, 0);
            panelGroup.add(stile);

            const shoe = makeMesh(
                `${prefix}_foot_shoe_${sideTag}`,
                bakeConvexEdgeHighlight(makeRoundedBox(L.stileW + 0.008 * S, L.footH + 0.008 * S, L.frameD + 0.008 * S, 0.006 * S, 1, 2.5)),
                matBrass
            );
            shoe.position.set(sx, (L.footH + 0.008 * S) * 0.5, 0);
            panelGroup.add(shoe);

            for (const cy of [L.panelH - 0.042 * S, sillTopY + 0.025 * S]) {
                const cTag = cy > L.panelH * 0.5 ? 'top' : 'bot';
                const bracket = makeMesh(
                    `${prefix}_bracket_${sideTag}_${cTag}`,
                    makeRoundedBox(L.stileW + 0.009 * S, 0.036 * S, L.frameD + 0.009 * S, 0.004 * S, 1, 2.6),
                    matBrass
                );
                bracket.position.set(sx, cy, 0);
                panelGroup.add(bracket);
            }
        }

        const header = markNamedPart(makeMesh(
            `${prefix}_header_rail`,
            bakeConvexEdgeHighlight(makeRoundedBox(innerW + 0.012 * S, L.headerH, L.frameD - 0.004 * S, 0.006 * S, 2, smooth)),
            matWood
        ));
        header.position.set(0, L.panelH - L.headerH * 0.5, 0);

        const crown = makeMesh(
            `${prefix}_crown_cap`,
            bakeConvexEdgeHighlight(makeRoundedBox(L.panelW + 0.016 * S, L.crownH, L.frameD + 0.010 * S, 0.007 * S, 2, smooth)),
            matTrim
        );
        crown.position.set(0, L.panelH + L.crownH * 0.5 - 0.004 * S, 0);

        const sill = makeMesh(
            `${prefix}_sill_rail`,
            makeRoundedBox(innerW + 0.012 * S, L.sillH, L.frameD - 0.004 * S, 0.005 * S, 1, smooth),
            matWood
        );
        sill.position.set(0, L.footH + L.sillH * 0.5, 0);

        const midRail = makeMesh(
            `${prefix}_mid_rail`,
            makeRoundedBox(innerW + 0.012 * S, L.midRailH, L.frameD - 0.004 * S, 0.005 * S, 1, smooth),
            matWood
        );
        midRail.position.set(0, midRailY, 0);

        const transomRail = makeMesh(
            `${prefix}_transom_rail`,
            makeRoundedBox(innerW + 0.012 * S, L.midRailH, L.frameD - 0.004 * S, 0.005 * S, 1, smooth),
            matWood
        );
        transomRail.position.set(0, transomRailY, 0);
        panelGroup.add(header, crown, sill, midRail, transomRail);

        const wainscotFront = markNamedPart(makeMesh(
            `${prefix}_wainscot_front`,
            makeRecessedPanel(innerW + 0.006 * S, L.wainscotH + 0.006 * S, L.frameD * 0.52, 0.028 * S, 0.009 * S, 0.004 * S, { upAxis: '+z' }),
            matTrim
        ));
        wainscotFront.position.set(0, wainscotMidY, L.frameD * 0.22);

        const wainscotBack = makeMesh(
            `${prefix}_wainscot_back`,
            makeRecessedPanel(innerW + 0.006 * S, L.wainscotH + 0.006 * S, L.frameD * 0.52, 0.028 * S, 0.009 * S, 0.004 * S, { upAxis: '-z' }),
            matTrim
        );
        wainscotBack.position.set(0, wainscotMidY, -L.frameD * 0.22);
        panelGroup.add(wainscotFront, wainscotBack);

        const paperSheet = markNamedPart(makeMesh(
            `${prefix}_washi_paper`,
            makeRoundedBox(innerW + 0.008 * S, mainH + L.transomH + L.midRailH + 0.008 * S, L.paperD, 0.0015 * S, 1, 2.5),
            matPaper
        ));
        paperSheet.position.set(0, (mainBotY + headerBotY) * 0.5, 0);
        panelGroup.add(paperSheet);

        const transomCols = 5;
        for (let i = 1; i < transomCols; i++) {
            const tx = -innerW * 0.5 + (innerW * i) / transomCols;
            const tBar = makeMesh(
                `${prefix}_transom_slat_${i}`,
                makeRoundedBox(L.kumikoVertW * 0.85, L.transomH + 0.010 * S, L.kumikoVertD, 0.002 * S, 1, 2.5),
                matWood
            );
            tBar.position.set(tx, transomMidY, 0);
            panelGroup.add(tBar);
        }

        if (isCenterHero) {
            const artW = innerW * 0.72;
            const artH = mainH * 0.62;
            const artBotY = mainMidY - artH * 0.5;
            const artTopY = mainMidY + artH * 0.5;

            for (const [tag, hy] of [['art_bot', artBotY], ['art_top', artTopY]]) {
                const hBar = makeMesh(
                    `${prefix}_kumiko_${tag}`,
                    makeRoundedBox(innerW + 0.008 * S, L.kumikoHorizH * 1.15, L.kumikoHorizD, 0.003 * S, 1, 2.5),
                    matWood
                );
                hBar.position.set(0, hy, 0);
                panelGroup.add(hBar);
            }
            for (const sgn of [-1, 1]) {
                const vBar = makeMesh(
                    `${prefix}_kumiko_art_side_${sgn > 0 ? 'l' : 'r'}`,
                    makeRoundedBox(L.kumikoVertW, mainH + 0.008 * S, L.kumikoVertD, 0.002 * S, 1, 2.5),
                    matWood
                );
                vBar.position.set(sgn * (artW * 0.5), mainMidY, 0);
                panelGroup.add(vBar);
            }

            const bandH = (mainH - artH) * 0.5;
            for (const [bTag, by] of [['low', mainBotY + bandH * 0.5], ['high', mainTopY - bandH * 0.5]]) {
                const midV = makeMesh(
                    `${prefix}_kumiko_band_${bTag}`,
                    makeRoundedBox(L.kumikoVertW, bandH + 0.006 * S, L.kumikoVertD, 0.002 * S, 1, 2.5),
                    matWood
                );
                midV.position.set(0, by, 0);
                panelGroup.add(midV);
            }

            const artCanvas = makeMesh(
                `${prefix}_sumi_art_backing`,
                makeRoundedBox(artW - 0.016 * S, artH - 0.016 * S, L.paperD + 0.003 * S, 0.001 * S, 1, 2.5),
                matPaper
            );
            artCanvas.position.set(0, mainMidY, 0);
            panelGroup.add(artCanvas);

            mountSurfaceDecal(`${prefix}_sumi_motif`, artCanvas, sumiDecalMat, [artW - 0.036 * S, artH - 0.036 * S], {
                face: '+z', surfaceOffset: 0.0035 * S, conformToSurface: false
            });
        } else {
            const vCols = 3;
            for (let c = 1; c < vCols; c++) {
                const vx = -innerW * 0.5 + (innerW * c) / vCols;
                const vBar = makeMesh(
                    `${prefix}_kumiko_v_${c}`,
                    makeRoundedBox(L.kumikoVertW, mainH + 0.008 * S, L.kumikoVertD, 0.002 * S, 1, 2.5),
                    matWood
                );
                vBar.position.set(vx, mainMidY, 0);
                panelGroup.add(vBar);
            }
            const hRows = 5;
            for (let r = 1; r < hRows; r++) {
                const hy = mainBotY + (mainH * r) / hRows;
                const hBar = makeMesh(
                    `${prefix}_kumiko_h_${r}`,
                    makeRoundedBox(innerW + 0.008 * S, L.kumikoHorizH, L.kumikoHorizD, 0.0025 * S, 1, 2.5),
                    matWood
                );
                hBar.position.set(0, hy, 0);
                panelGroup.add(hBar);
            }
        }

        return panelGroup;
    };

    const centerPanel = buildShojiPanel('center', animGroup, 0, true);

    const hingeX = L.panelW * 0.5 + L.hingeGap * 0.5;
    const doorLPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [hingeX, 0, 0], {
        role: 'screen_wing_l', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-85, 85] }, defaultOpenRatio: foldAmount
    }));
    const doorLOff = makeOffsetGroup(doorLPivot, 'door_l_fold_offset', { rot: [0, -L.foldRad, 0] });
    const leftPanel = buildShojiPanel('wing_l', doorLOff, L.panelW * 0.5 + L.hingeGap * 0.5, false);

    const doorRPivot = markNamedPart(mountPivotAtLocal('door_r_pivot', animGroup, [-hingeX, 0, 0], {
        role: 'screen_wing_r', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-85, 85] }, defaultOpenRatio: foldAmount
    }));
    const doorROff = makeOffsetGroup(doorRPivot, 'door_r_fold_offset', { rot: [0, L.foldRad, 0] });
    const rightPanel = buildShojiPanel('wing_r', doorROff, -(L.panelW * 0.5 + L.hingeGap * 0.5), false);

    const rPin = 0.0075 * S;
    const hingePinGeo = makeLatheProfile([
        [0, -0.028 * S], [rPin, -0.028 * S], [rPin * 1.15, -0.022 * S],
        [rPin, 0.022 * S], [rPin * 1.15, 0.028 * S], [0, 0.028 * S]
    ], 10);
    const hingeYs = [0.24 * S, L.panelH * 0.50, L.panelH - 0.22 * S];
    for (const [idx, hy] of hingeYs.entries()) {
        for (const sgn of [-1, 1]) {
            const side = sgn > 0 ? 'l' : 'r';
            const pin = makeMesh(`hinge_pin_${side}_${idx + 1}`, hingePinGeo, matBrass);
            pin.position.set(sgn * hingeX, hy, 0);
            animGroup.add(pin);

            const strap = makeMesh(
                `hinge_strap_${side}_${idx + 1}`,
                makeRoundedBox(0.030 * S, 0.036 * S, L.frameD + 0.008 * S, 0.003 * S, 1, 2.5),
                matBrass
            );
            strap.position.set(sgn * (hingeX - 0.012 * S), hy, 0);
            animGroup.add(strap);
        }
    }
    hingePinGeo.dispose();

    if (hasHangingLantern) {
        const hookX = L.panelW * 0.24;
        const hookY = L.panelH - 0.06 * S;
        const hookZ = L.frameD * 0.40;
        const hookPts = [
            [hookX, hookY, hookZ - 0.012 * S],
            [hookX, hookY + 0.028 * S, hookZ + 0.055 * S],
            [hookX, hookY + 0.018 * S, hookZ + 0.135 * S],
            [hookX, hookY - 0.024 * S, hookZ + 0.155 * S]
        ];
        const hookMesh = markNamedPart(makeMesh(
            'lantern_brass_hook',
            makeTaperedTube(hookPts, [0.008 * S, 0.0065 * S, 0.0055 * S, 0.005 * S], 12, 8),
            matBrass
        ));
        const hookPlate = makeMesh(
            'lantern_hook_plate',
            makeRoundedBox(0.044 * S, 0.044 * S, 0.014 * S, 0.005 * S, 1, 2.5),
            matBrass
        );
        hookPlate.position.set(hookX, hookY, hookZ + 0.004 * S);
        animGroup.add(hookMesh, hookPlate);

        const lantX = hookX;
        const lantTopY = hookY - 0.020 * S;
        const lantZ = hookZ + 0.155 * S;
        const cord = makeMesh(
            'lantern_hang_cord',
            makeRoundedBox(0.005 * S, 0.055 * S, 0.005 * S, 0.001 * S, 1, 2.5),
            matBrass
        );
        cord.position.set(lantX, lantTopY - 0.024 * S, lantZ);

        const lantCenterY = lantTopY - 0.135 * S;
        const rLant = 0.068 * S;
        const lanternBodyGeo = makeLatheProfile([
            [0, -0.078 * S], [rLant * 0.56, -0.074 * S], [rLant * 0.92, -0.046 * S],
            [rLant, 0], [rLant * 0.92, 0.046 * S], [rLant * 0.56, 0.074 * S], [0, 0.078 * S]
        ], 14);
        const lanternBody = markNamedPart(makeMesh('chochin_lantern_body', lanternBodyGeo, matLantern));
        lanternBody.position.set(lantX, lantCenterY, lantZ);
        lanternBodyGeo.dispose();

        const capGeo = makeLatheProfile([
            [0, -0.010 * S], [rLant * 0.62, -0.010 * S], [rLant * 0.66, 0.008 * S], [0, 0.010 * S]
        ], 12);
        const capTop = makeMesh('chochin_cap_top', capGeo, matTrim);
        capTop.position.set(lantX, lantCenterY + 0.078 * S, lantZ);
        const capBot = makeMesh('chochin_cap_bot', capGeo, matTrim);
        capBot.position.set(lantX, lantCenterY - 0.078 * S, lantZ);
        capGeo.dispose();

        const tasselGeo = makeLatheProfile([
            [0, -0.088 * S], [0.016 * S, -0.084 * S], [0.011 * S, -0.032 * S],
            [0.015 * S, -0.012 * S], [0.007 * S, 0], [0, 0]
        ], 10);
        const tassel = makeMesh('chochin_silk_tassel', tasselGeo, matTassel);
        tassel.position.set(lantX, lantCenterY - 0.084 * S, lantZ);
        tasselGeo.dispose();

        animGroup.add(cord, lanternBody, capTop, capBot, tassel);
    }

    addSocket('interior_socket', animGroup, [0, 0, 0.36 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('top_stack', animGroup, [0, L.panelH + L.crownH, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('wall_mount', animGroup, [0, L.panelH * 0.72, L.frameD * 0.5], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider(centerPanel, { name: 'col_shoji_center', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(leftPanel, { name: 'col_shoji_wing_l', type: 'box', parentNode: doorLOff, layer: 'prop' });
    addAutoCollider(rightPanel, { name: 'col_shoji_wing_r', type: 'box', parentNode: doorROff, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}