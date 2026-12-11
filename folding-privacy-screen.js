// Asset: folding_privacy_screen | Pack: interior | OpenPoly3D V1.0 Recipe
// Three-panel articulated folding privacy screen with recessed wainscoting, woven fabric bays,
// optional carved upper lattice & ambient crown lantern, and zeroed Y-axis brass barrel hinges.

export const meta = {
    id: 'folding_privacy_screen',
    name: 'Folding Privacy Screen',
    pack: 'interior',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.95, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['room_divider', 'folding_hinge', 'privacy_partition', 'hook_storage'],
    sceneTags: ['privacy_screen', 'room_divider', 'furniture', 'interior', 'folding', 'wood', 'linen', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'walnut_linen', options: ['walnut_linen', 'birch_sage', 'clinical_slate'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        panelWidth: { type: 'number', group: 'proportion', default: 0.56, min: 0.46, max: 0.68, step: 0.04 },
        hasUpperLattice: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.45, min: 0.0, max: 1.0, step: 0.15 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Walnut Artisan Screen', values: { colorway: 'walnut_linen', accentColor: '', panelWidth: 0.56, hasUpperLattice: true, openAmount: 0.45, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Birch Divider', values: { colorway: 'birch_sage', accentColor: '', panelWidth: 0.46, hasUpperLattice: false, openAmount: 0.25, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Grand Folded Partition', values: { colorway: 'walnut_linen', accentColor: '', panelWidth: 0.68, hasUpperLattice: true, openAmount: 0.75, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Evening Lantern Glow', values: { colorway: 'clinical_slate', accentColor: '#FF9E2C', panelWidth: 0.58, hasUpperLattice: true, openAmount: 0.60, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Flat Minimalist Wall', values: { colorway: 'birch_sage', accentColor: '#00E5FF', panelWidth: 0.62, hasUpperLattice: false, openAmount: 0.0, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['reading_armchair', 'bedside_floor_lamp', 'woven_laundry_hamper', 'wooden_valet_stand'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile,
        makeGroup, makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['walnut_linen', 'birch_sage', 'clinical_slate'], 'walnut_linen');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const panelWidth = clamp(options.panelWidth, 0.46, 0.68, 0.56);
    const hasUpperLattice = options.hasUpperLattice !== undefined ? Boolean(options.hasUpperLattice) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.45);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, panelWidth, hasUpperLattice, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });
    const smooth = clamp(roleProfile.smoothness, 2.25, 2.60, 2.45);

    const PALETTES = {
        walnut_linen: { wood: '#7A4F2B', trim: '#5E3B1E', fabric: '#EFE4D0', motif: '#B68952', hardware: '#D4A24C', glass: '#DCEFF5', glow: '#FF9E2C' },
        birch_sage: { wood: '#D4B488', trim: '#A9885D', fabric: '#CFE0D2', motif: '#5C8268', hardware: '#B8C4D0', glass: '#E5F4F0', glow: '#FFF2A6' },
        clinical_slate: { wood: '#434C59', trim: '#2E3540', fabric: '#DCE7EE', motif: '#5E849C', hardware: '#C4CED8', glass: '#B5E2F5', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.walnut_linen;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        panelW: panelWidth * S,
        panelH: 1.78 * S,
        frameD: 0.038 * S,
        stileW: 0.052 * S,
        railH: 0.054 * S,
        footH: 0.085 * S,
        hingeGap: 0.036 * S,
        hingeX: panelWidth * 0.5 * S + 0.018 * S,
        dadoTopY: 0.58 * S,
        transomBotY: 1.38 * S,
        crownH: 0.036 * S,
        hookY: 1.36 * S,
        rHinge: 0.013 * S,
        rPeg: 0.012 * S,
        rFinial: 0.018 * S,
        foldRad: openAmount * (56 * Math.PI / 180)
    });

    const innerW = L.panelW - L.stileW * 2;
    const dadoBotY = L.footH + L.railH;
    const dadoH = L.dadoTopY - L.railH * 0.5 - dadoBotY;
    const dadoCenterY = dadoBotY + dadoH * 0.5;
    const midBotY = L.dadoTopY + L.railH * 0.5;
    const midTopY = L.transomBotY - L.railH * 0.5;
    const midH = midTopY - midBotY;
    const midCenterY = midBotY + midH * 0.5;
    const topBotY = L.transomBotY + L.railH * 0.5;
    const topTopY = L.panelH - L.crownH - L.railH;
    const topH = topTopY - topBotY;
    const topCenterY = topBotY + topH * 0.5;
    const bodyBotY = L.footH;
    const bodyTopY = L.panelH - L.crownH;
    const bodyH = bodyTopY - bodyBotY;

    const matWood = makeMat('mat_screen_wood', 'wood_natural', { color: pal.wood, roughness: 0.72, metalness: 0.02, aoMode: 'warm' });
    const matTrim = makeMat('mat_screen_trim', 'secondary_trim', { color: pal.trim, roughness: 0.62, metalness: 0.04, aoMode: 'warm' });
    const matFabric = makeMat('mat_screen_fabric', 'cloth_accent', { color: pal.fabric, roughness: 0.88, metalness: 0.0, microKind: 'cloth_fold' });
    const matHardware = makeMat('mat_screen_hardware', 'metal_hardware', { color: pal.hardware, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90 });
    const matGlass = makeMat('mat_screen_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.12, metalness: 0.12, transparent: true, opacity: 0.42, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_screen_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const matWeaveDecal = makeCanvasDecal('mat_screen_weave_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const pad = w * 0.08;
        ctx.strokeStyle = pal.motif;
        ctx.globalAlpha = 0.72;
        ctx.lineWidth = 6;
        ctx.strokeRect(pad, pad, w - pad * 2, h - pad * 2);
        ctx.lineWidth = 3;
        ctx.strokeRect(pad + 14, pad + 14, w - (pad + 14) * 2, h - (pad + 14) * 2);

        ctx.globalAlpha = 0.28;
        ctx.lineWidth = 2;
        for (let y = pad + 32; y < h - pad - 24; y += 26) {
            ctx.beginPath();
            ctx.moveTo(pad + 20, y);
            ctx.lineTo(w - pad - 20, y);
            ctx.stroke();
        }

        ctx.globalAlpha = 0.65;
        ctx.strokeStyle = pal.motif;
        ctx.lineWidth = 5;
        ctx.beginPath();
        ctx.moveTo(w * 0.5, h * 0.80);
        ctx.quadraticCurveTo(w * 0.46, h * 0.52, w * 0.52, h * 0.22);
        ctx.stroke();

        const leaves = [
            [0.50, 0.66, -1, 0.14], [0.49, 0.54, 1, 0.15],
            [0.49, 0.42, -1, 0.13], [0.51, 0.32, 1, 0.12]
        ];
        ctx.fillStyle = pal.motif;
        for (const [lx, ly, dir, len] of leaves) {
            ctx.beginPath();
            ctx.ellipse(w * (lx + dir * len * 0.55), h * (ly - 0.03), w * len * 0.55, h * 0.028, dir * -0.45, 0, Math.PI * 2);
            ctx.fill();
        }

        ctx.globalAlpha = 0.78;
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.20, w * 0.055, 0, Math.PI * 2);
        ctx.stroke();
    }, { width: 512, height: 512, roughness: 0.84, metalness: 0.02, transparent: true, alphaTest: 0.08 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.walnut_linen;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_screen_wood) matByName.mat_screen_wood.color.set(p.wood);
        if (matByName.mat_screen_trim) matByName.mat_screen_trim.color.set(p.trim);
        if (matByName.mat_screen_fabric) matByName.mat_screen_fabric.color.set(p.fabric);
        if (matByName.mat_screen_hardware) matByName.mat_screen_hardware.color.set(p.hardware);
        if (matByName.mat_screen_glass) matByName.mat_screen_glass.color.set(p.glass);
        if (matByName.mat_screen_glow) {
            matByName.mat_screen_glow.color.set(g);
            setDayEmissive(matByName.mat_screen_glow, g, 0.18);
            setNightEmissive(matByName.mat_screen_glow, g, 1.55);
        }
    });

    const footGeo = makeLatheProfile([
        [0, 0], [0.017 * S, 0], [0.021 * S, 0.024 * S], [0.024 * S, L.footH + 0.018 * S], [0, L.footH + 0.018 * S]
    ], 10);
    const ferruleGeo = makeLatheProfile([
        [0, 0], [0.018 * S, 0], [0.022 * S, 0.032 * S], [0, 0.032 * S]
    ], 10);
    const hingeBarrelGeo = makeLatheProfile([
        [0, -0.044 * S], [L.rHinge * 0.72, -0.044 * S], [L.rHinge, -0.036 * S],
        [L.rHinge, 0.036 * S], [L.rHinge * 0.72, 0.044 * S], [0, 0.044 * S]
    ], 10);
    const diamondGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [0, 0.046 * S], [0.036 * S, 0], [0, -0.046 * S], [-0.036 * S, 0]
    ], 0.016 * S, 0.004 * S));
    const finialGeo = makeLatheProfile([
        [0, 0], [L.rFinial, 0], [L.rFinial * 0.88, 0.012 * S], [L.rFinial * 0.45, 0.024 * S],
        [L.rFinial * 0.72, 0.036 * S], [0, 0.046 * S]
    ], 10);

    function buildPanelAssembly(tag, parentNode, centerX, isCenter) {
        const panelGroup = makeGroup(`screen_panel_${tag}`);
        panelGroup.position.set(centerX, 0, 0);
        parentNode.add(panelGroup);

        for (const sx of [-1, 1]) {
            const side = sx > 0 ? 'l' : 'r';
            const stileX = sx * (L.panelW * 0.5 - L.stileW * 0.5);
            const stile = markNamedPart(makeMesh(
                `panel_${tag}_stile_${side}`,
                bakeConvexEdgeHighlight(makeRoundedBox(L.stileW, bodyH, L.frameD, 0.009 * S, 2, smooth)),
                matWood
            ));
            stile.position.set(stileX, bodyBotY + bodyH * 0.5, 0);
            panelGroup.add(stile);

            const foot = makeMesh(`panel_${tag}_foot_${side}`, footGeo, matTrim);
            foot.position.set(stileX, 0, 0);
            const ferrule = makeMesh(`panel_${tag}_ferrule_${side}`, ferruleGeo, matHardware);
            ferrule.position.set(stileX, 0, 0);
            panelGroup.add(foot, ferrule);

            if (hasUpperLattice) {
                const capCorner = makeMesh(
                    `panel_${tag}_corner_cap_${side}`,
                    bakeConvexEdgeHighlight(makeRoundedBox(L.stileW + 0.010 * S, 0.032 * S, L.frameD + 0.010 * S, 0.005 * S, 1, 2.5)),
                    matHardware
                );
                capCorner.position.set(stileX, bodyTopY - 0.022 * S, 0);
                panelGroup.add(capCorner);
            }
        }

        const railSpecs = [
            ['bot', L.footH + L.railH * 0.5],
            ['dado', L.dadoTopY],
            ['transom', L.transomBotY],
            ['top', bodyTopY - L.railH * 0.5]
        ];
        for (const [rName, ry] of railSpecs) {
            const rail = makeMesh(
                `panel_${tag}_rail_${rName}`,
                makeRoundedBox(innerW + 0.016 * S, L.railH, L.frameD - 0.006 * S, 0.007 * S, 2, smooth),
                matWood
            );
            rail.position.set(0, ry, 0);
            panelGroup.add(rail);
        }

        const crown = markNamedPart(makeMesh(
            `panel_${tag}_crown`,
            bakeConvexEdgeHighlight(makeRoundedBox(L.panelW + 0.014 * S, L.crownH, L.frameD + 0.014 * S, 0.008 * S, 2, smooth)),
            matTrim
        ));
        crown.position.set(0, L.panelH - L.crownH * 0.5, 0);
        panelGroup.add(crown);

        const dadoDepth = L.frameD - 0.010 * S;
        const dadoFront = makeMesh(
            `panel_${tag}_dado_front`,
            makeRecessedPanel(innerW + 0.008 * S, dadoH + 0.008 * S, dadoDepth * 0.5, 0.026 * S, 0.008 * S, 0.004 * S, { upAxis: '+z' }),
            matTrim
        );
        dadoFront.position.set(0, dadoCenterY, dadoDepth * 0.25);
        const dadoBack = makeMesh(
            `panel_${tag}_dado_back`,
            makeRecessedPanel(innerW + 0.008 * S, dadoH + 0.008 * S, dadoDepth * 0.5, 0.026 * S, 0.008 * S, 0.004 * S, { upAxis: '-z' }),
            matTrim
        );
        dadoBack.position.set(0, dadoCenterY, -dadoDepth * 0.25);
        panelGroup.add(dadoFront, dadoBack);

        const fabricPanel = markNamedPart(makeMesh(
            `panel_${tag}_fabric`,
            makeRoundedBox(innerW + 0.010 * S, midH + 0.010 * S, 0.016 * S, 0.004 * S, 1, 2.5),
            matFabric
        ));
        fabricPanel.position.set(0, midCenterY, 0);
        panelGroup.add(fabricPanel);

        mountSurfaceDecal(`panel_${tag}_motif_front`, fabricPanel, matWeaveDecal, [innerW * 0.88, midH * 0.88], {
            face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: panelGroup
        });
        mountSurfaceDecal(`panel_${tag}_motif_back`, fabricPanel, matWeaveDecal, [innerW * 0.88, midH * 0.88], {
            face: '-z', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: panelGroup
        });

        const upperGlass = makeMesh(
            `panel_${tag}_transom_glass`,
            makeRoundedBox(innerW + 0.008 * S, topH + 0.008 * S, 0.008 * S, 0.002 * S, 1, 2.5),
            matGlass,
            false
        );
        upperGlass.position.set(0, topCenterY, 0);
        panelGroup.add(upperGlass);

        if (hasUpperLattice) {
            const barV = makeMesh(
                `panel_${tag}_lattice_v`,
                makeRoundedBox(0.018 * S, topH + 0.012 * S, 0.018 * S, 0.004 * S, 1, 2.5),
                matWood
            );
            barV.position.set(0, topCenterY, 0);
            const barH = makeMesh(
                `panel_${tag}_lattice_h`,
                makeRoundedBox(innerW + 0.012 * S, 0.018 * S, 0.024 * S, 0.004 * S, 1, 2.5),
                matWood
            );
            barH.position.set(0, topCenterY, 0);
            const medallion = makeMesh(`panel_${tag}_medallion`, diamondGeo, matHardware);
            medallion.position.set(0, topCenterY, 0);
            panelGroup.add(barV, barH, medallion);

            for (const sx of [-1, 1]) {
                const subX = sx * innerW * 0.28;
                const subBar = makeMesh(
                    `panel_${tag}_lattice_sub_${sx > 0 ? 'l' : 'r'}`,
                    makeRoundedBox(0.012 * S, topH + 0.010 * S, 0.014 * S, 0.003 * S, 1, 2.5),
                    matTrim
                );
                subBar.position.set(subX, topCenterY, 0);
                panelGroup.add(subBar);
            }
        } else {
            const insetFrame = makeMesh(
                `panel_${tag}_transom_bezel`,
                makeRecessedPanel(innerW + 0.006 * S, topH + 0.006 * S, 0.022 * S, 0.022 * S, 0.008 * S, 0.004 * S, { upAxis: '+z', omitBack: true }),
                matTrim
            );
            insetFrame.position.set(0, topCenterY, 0.003 * S);
            panelGroup.add(insetFrame);
        }

        if (isCenter) {
            const finial = makeMesh('panel_c_crown_finial', finialGeo, matHardware);
            finial.position.set(0, L.panelH - 0.004 * S, 0);
            panelGroup.add(finial);

            const hookBar = markNamedPart(makeMesh(
                'panel_c_rear_hook_bar',
                bakeConvexEdgeHighlight(makeRoundedBox(innerW * 0.78, 0.036 * S, 0.018 * S, 0.005 * S, 1, 2.5)),
                matTrim
            ));
            hookBar.position.set(0, L.hookY, -L.frameD * 0.5 - 0.006 * S);
            panelGroup.add(hookBar);

            for (const [idx, px] of [-innerW * 0.26, 0, innerW * 0.26].entries()) {
                const pegGeo = makeLatheProfile([
                    [0, 0], [L.rPeg * 0.85, 0], [L.rPeg * 0.55, 0.028 * S], [L.rPeg, 0.042 * S], [0, 0.048 * S]
                ], 8);
                const peg = makeMesh(`panel_c_rear_hook_${idx + 1}`, pegGeo, matHardware);
                peg.rotation.x = -Math.PI * 0.5;
                peg.position.set(px, L.hookY, -L.frameD * 0.5 - 0.010 * S);
                panelGroup.add(peg);
                pegGeo.dispose();
            }

            const lanternArmZ = L.frameD * 0.5 + 0.09 * S;
            const lanternTopY = L.panelH - 0.012 * S;
            makeStrutBetween(
                'screen_lantern_bracket',
                [L.panelW * 0.22, lanternTopY, 0],
                [L.panelW * 0.22, lanternTopY + 0.025 * S, lanternArmZ],
                0.009 * S,
                matHardware,
                { parent: panelGroup, embed: 0.014 * S }
            );
            const lanternCap = makeMesh(
                'screen_lantern_cap',
                makeRoundedBox(0.088 * S, 0.022 * S, 0.088 * S, 0.006 * S, 2, 2.5),
                matHardware
            );
            lanternCap.position.set(L.panelW * 0.22, lanternTopY - 0.005 * S, lanternArmZ);
            const lanternBase = makeMesh(
                'screen_lantern_base',
                makeRoundedBox(0.082 * S, 0.018 * S, 0.082 * S, 0.005 * S, 2, 2.5),
                matHardware
            );
            lanternBase.position.set(L.panelW * 0.22, lanternTopY - 0.115 * S, lanternArmZ);
            const lanternCore = makeMesh(
                'screen_lantern_core',
                makeRoundedBox(0.056 * S, 0.088 * S, 0.056 * S, 0.014 * S, 2, 2.4),
                matGlow,
                false
            );
            lanternCore.position.set(L.panelW * 0.22, lanternTopY - 0.060 * S, lanternArmZ);
            const lanternGlass = makeMesh(
                'screen_lantern_glass',
                makeRoundedBox(0.072 * S, 0.098 * S, 0.072 * S, 0.010 * S, 2, 2.5),
                matGlass,
                false
            );
            lanternGlass.position.set(L.panelW * 0.22, lanternTopY - 0.060 * S, lanternArmZ);
            panelGroup.add(lanternCap, lanternBase, lanternCore, lanternGlass);
        }

        return panelGroup;
    }

    const centerPanelGroup = buildPanelAssembly('c', animGroup, 0, true);

    const doorLPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [L.hingeX, 0, 0], {
        role: 'hinge_door', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-65, 65] }, defaultOpenRatio: openAmount
    }));
    const wingLOff = makeOffsetGroup(doorLPivot, 'wing_l_fold_offset', { rot: [0, -L.foldRad, 0] });
    buildPanelAssembly('l', wingLOff, L.hingeGap * 0.5 + L.panelW * 0.5, false);

    const doorRPivot = markNamedPart(mountPivotAtLocal('door_r_pivot', animGroup, [-L.hingeX, 0, 0], {
        role: 'hinge_door', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-65, 65] }, defaultOpenRatio: openAmount
    }));
    const wingROff = makeOffsetGroup(doorRPivot, 'wing_r_fold_offset', { rot: [0, L.foldRad, 0] });
    buildPanelAssembly('r', wingROff, -(L.hingeGap * 0.5 + L.panelW * 0.5), false);

    const hingeYs = [L.footH + 0.22 * S, L.dadoTopY + 0.34 * S, L.transomBotY + 0.14 * S];
    for (const [hIdx, hy] of hingeYs.entries()) {
        for (const [sideTag, sgn, pivotNode, wingOff] of [
            ['l', 1, doorLPivot, wingLOff],
            ['r', -1, doorRPivot, wingROff]
        ]) {
            const barrel = makeMesh(`hinge_barrel_${sideTag}_${hIdx + 1}`, hingeBarrelGeo, matHardware);
            barrel.position.set(0, hy, 0);
            pivotNode.add(barrel);

            const centerStrap = makeMesh(
                `hinge_strap_c_${sideTag}_${hIdx + 1}`,
                makeRoundedBox(L.hingeGap * 0.5 + 0.028 * S, 0.068 * S, 0.012 * S, 0.003 * S, 1, 2.5),
                matHardware
            );
            centerStrap.position.set(sgn * (L.panelW * 0.5 + L.hingeGap * 0.25 - 0.012 * S), hy, 0);
            animGroup.add(centerStrap);

            const wingStrap = makeMesh(
                `hinge_strap_w_${sideTag}_${hIdx + 1}`,
                makeRoundedBox(L.hingeGap * 0.5 + 0.028 * S, 0.068 * S, 0.012 * S, 0.003 * S, 1, 2.5),
                matHardware
            );
            wingStrap.position.set(sgn * (L.hingeGap * 0.25 + 0.012 * S), hy, 0);
            wingOff.add(wingStrap);
        }
    }

    footGeo.dispose();
    ferruleGeo.dispose();
    hingeBarrelGeo.dispose();
    diamondGeo.dispose();
    finialGeo.dispose();

    addSocket('top_stack', animGroup, [0, L.panelH, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('slot_1', animGroup, [0, L.hookY, -L.frameD * 0.5 - 0.042 * S], [0, Math.PI, 0], { accepts: ['prop_small', 'pickup', 'cape_gear'] });
    addSocket('interior_socket', animGroup, [0, 0, 0.34 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup', 'vfx_status'] });

    addAutoCollider(centerPanelGroup, { name: 'col_screen_center', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(wingLOff, { name: 'col_screen_wing_l', type: 'box', parentNode: wingLOff, layer: 'prop' });
    addAutoCollider(wingROff, { name: 'col_screen_wing_r', type: 'box', parentNode: wingROff, layer: 'prop' });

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