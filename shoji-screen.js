// Asset: shoji_screen | Pack: interior | OpenPoly3D V1.0 Recipe
// Traditional 3-panel articulated Japanese Shoji folding screen with kumiko lattice, Sumi-e art bay, brass kanagu hardware, and optional ranma crest with hanging andon lantern.

export const meta = {
    id: 'shoji_screen',
    name: 'Shoji Screen',
    pack: 'interior',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.05, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['room_divider', 'folding_screen', 'interior_partition'],
    sceneTags: ['shoji', 'screen', 'japanese', 'furniture', 'interior', 'partition', 'wood', 'vinyl_chibi'],
    region: ['east_asia'],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'hinoki_gold', options: ['hinoki_gold', 'yakisugi_crimson', 'sakura_ivory'] },
        panelHeight: { type: 'number', group: 'proportion', default: 1.75, min: 1.45, max: 2.05, step: 0.15 },
        latticeDensity: { type: 'select', group: 'structure', default: 'classic', options: ['minimal', 'classic', 'dense'] },
        hasTopCrest: { type: 'boolean', group: 'structure', default: true },
        foldAmount: { type: 'number', group: 'state', default: 0.35, min: 0.0, max: 1.0, step: 0.15 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Hinoki Tea House', values: { colorway: 'hinoki_gold', panelHeight: 1.75, latticeDensity: 'classic', hasTopCrest: true, foldAmount: 0.35, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Minimal Screen', values: { colorway: 'sakura_ivory', panelHeight: 1.45, latticeDensity: 'minimal', hasTopCrest: false, foldAmount: 0.20, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Yakisugi Divider', values: { colorway: 'yakisugi_crimson', panelHeight: 2.05, latticeDensity: 'dense', hasTopCrest: true, foldAmount: 0.50, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Evening Andon Glow', values: { colorway: 'yakisugi_crimson', panelHeight: 1.80, latticeDensity: 'classic', hasTopCrest: true, foldAmount: 0.70, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Flat Sakura Partition', values: { colorway: 'sakura_ivory', panelHeight: 1.65, latticeDensity: 'dense', hasTopCrest: false, foldAmount: 0.0, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['chabudai_tea_table', 'tatami_floor_cushion', 'andon_floor_lantern', 'tokonoma_display_cabinet'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeGroup, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeCanvasDecal,
        mountSurfaceDecal, bakeConvexEdgeHighlight, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['hinoki_gold', 'yakisugi_crimson', 'sakura_ivory'], 'hinoki_gold');
    const panelHeight = clamp(options.panelHeight, 1.45, 2.05, 1.75);
    const latticeDensity = pick(options.latticeDensity, ['minimal', 'classic', 'dense'], 'classic');
    const hasTopCrest = options.hasTopCrest !== undefined ? Boolean(options.hasTopCrest) : true;
    const foldAmount = clamp(options.foldAmount, 0.0, 1.0, 0.35);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, panelHeight, latticeDensity, hasTopCrest, foldAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        hinoki_gold: {
            wood: '#B4834E', woodDark: '#7C522B', washi: '#F6EEDF',
            brass: '#D4A24C', cord: '#C93B4B', glow: '#FF9E2C', ink: '#2F363B'
        },
        yakisugi_crimson: {
            wood: '#3E332E', woodDark: '#261E1B', washi: '#F3EAD6',
            brass: '#D9A74A', cord: '#B82E3A', glow: '#FFB14A', ink: '#2A2524'
        },
        sakura_ivory: {
            wood: '#9A6350', woodDark: '#6D4234', washi: '#FBF2EE',
            brass: '#CFA97E', cord: '#D86C7E', glow: '#FFE29E', ink: '#4A3639'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.hinoki_gold;

    const L = strictLayout({
        S,
        panelW: 0.56 * S,
        panelH: panelHeight * S,
        frameD: 0.036 * S,
        stileW: 0.044 * S,
        railH: 0.048 * S,
        footH: 0.065 * S,
        kickH: 0.36 * S,
        washiD: 0.006 * S,
        hingeGap: 0.008 * S,
        foldRad: foldAmount * (72 * Math.PI / 180),
        rHinge: 0.011 * S,
        rFinial: 0.022 * S,
        crestH: 0.14 * S
    });

    const smooth = roleProfile.smoothness || 2.45;
    const matWood = makeMat('mat_shoji_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.70, metalness: 0.03, weathering: 'subtle'
    });
    const matWoodDark = makeMat('mat_shoji_wood_dark', 'secondary_trim', {
        color: pal.woodDark, roughness: 0.75, metalness: 0.02, microKind: 'wood', weathering: 'subtle'
    });
    const matWashi = makeMat('mat_shoji_washi', 'primary_surface', {
        color: pal.washi, roughness: 0.86, metalness: 0.0, microKind: 'cloth_fold'
    });
    const matBrass = makeMat('mat_shoji_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matCord = makeMat('mat_shoji_cord', 'cloth_accent', {
        color: pal.cord, roughness: 0.80, metalness: 0.02, microKind: 'cloth'
    });
    const matLanternGlow = makeMat('mat_shoji_lantern_glow', 'emissive_core', {
        color: pal.glow, roughness: 0.16, metalness: 0.04,
        emissive: pal.glow, emissiveIntensity: nightMode ? 1.55 : 0.25,
        dayEmissive: pal.glow, dayEmissiveIntensity: 0.25,
        nightEmissive: pal.glow, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matInkDecal = makeCanvasDecal('mat_shoji_sumie_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        // Subtle mountain mist wash
        ctx.fillStyle = 'rgba(70, 82, 90, 0.16)';
        ctx.beginPath();
        ctx.moveTo(w * 0.06, h * 0.86);
        ctx.quadraticCurveTo(w * 0.32, h * 0.54, w * 0.58, h * 0.74);
        ctx.quadraticCurveTo(w * 0.78, h * 0.50, w * 0.94, h * 0.86);
        ctx.closePath();
        ctx.fill();

        // Sumi-e bamboo culms
        ctx.strokeStyle = 'rgba(42, 48, 52, 0.82)';
        ctx.lineCap = 'round';
        const stalks = [
            { x0: w * 0.28, x1: w * 0.34, lw: w * 0.024 },
            { x0: w * 0.44, x1: w * 0.41, lw: w * 0.018 },
            { x0: w * 0.68, x1: w * 0.63, lw: w * 0.020 }
        ];
        for (const st of stalks) {
            ctx.lineWidth = st.lw;
            for (let seg = 0; seg < 4; seg++) {
                const t0 = 0.14 + seg * 0.18;
                const t1 = t0 + 0.155;
                const sx0 = st.x0 + (st.x1 - st.x0) * t0;
                const sx1 = st.x0 + (st.x1 - st.x0) * t1;
                ctx.beginPath();
                ctx.moveTo(sx0, h * (1 - t0));
                ctx.lineTo(sx1, h * (1 - t1));
                ctx.stroke();
            }
        }
        // Bamboo leaves
        ctx.fillStyle = 'rgba(44, 54, 52, 0.78)';
        const leaves = [
            [0.33, 0.36, -0.55, 0.14], [0.35, 0.34, -0.25, 0.13], [0.31, 0.48, -2.55, 0.12],
            [0.42, 0.28, 0.35, 0.13], [0.44, 0.31, 0.68, 0.12], [0.65, 0.40, -0.45, 0.14],
            [0.64, 0.44, -2.40, 0.12], [0.66, 0.26, 0.42, 0.11]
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
        // Red hanko artist seal
        ctx.fillStyle = 'rgba(188, 48, 48, 0.85)';
        ctx.fillRect(w * 0.74, h * 0.74, w * 0.11, w * 0.11);
        ctx.strokeStyle = 'rgba(248, 240, 224, 0.90)';
        ctx.lineWidth = Math.max(2, w * 0.012);
        ctx.strokeRect(w * 0.76, h * 0.76, w * 0.07, w * 0.07);
    }, { width: 256, height: 384, roughness: 0.86, metalness: 0.0, alphaTest: 0.08, transparent: true });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.hinoki_gold;
        if (matByName.mat_shoji_wood) matByName.mat_shoji_wood.color.set(p.wood);
        if (matByName.mat_shoji_wood_dark) matByName.mat_shoji_wood_dark.color.set(p.woodDark);
        if (matByName.mat_shoji_washi) matByName.mat_shoji_washi.color.set(p.washi);
        if (matByName.mat_shoji_brass) matByName.mat_shoji_brass.color.set(p.brass);
        if (matByName.mat_shoji_cord) matByName.mat_shoji_cord.color.set(p.cord);
        if (matByName.mat_shoji_lantern_glow) {
            matByName.mat_shoji_lantern_glow.color.set(p.glow);
            setDayEmissive(matByName.mat_shoji_lantern_glow, p.glow, 0.25);
            setNightEmissive(matByName.mat_shoji_lantern_glow, p.glow, 1.55);
        }
    });

    const innerW = L.panelW - 2 * L.stileW;
    const frameBaseY = L.footH;
    const frameH = L.panelH - L.footH;
    const kickBotY = frameBaseY + L.railH;
    const kickTopY = kickBotY + L.kickH;
    const midRailCenterY = kickTopY + L.railH * 0.5;
    const winBotY = kickTopY + L.railH;
    const winTopY = L.panelH - L.railH;
    const winH = Math.max(0.42 * S, winTopY - winBotY);
    const winCenterY = (winBotY + winTopY) * 0.5;

    const footGeo = makeLatheProfile([
        [0, 0],
        [0.024 * S, 0],
        [0.026 * S, 0.018 * S],
        [0.019 * S, 0.036 * S],
        [0.023 * S, L.footH + 0.014 * S],
        [0, L.footH + 0.014 * S]
    ], 10);

    const buildPanel = (tag, host, centerX, isCenterPanel) => {
        const pGroup = makeGroup(`shoji_panel_${tag}_group`);
        pGroup.position.set(centerX, 0, 0);
        host.add(pGroup);

        // Outer vertical stiles
        for (const sgn of [-1, 1]) {
            const sideTag = sgn > 0 ? 'l' : 'r';
            const stile = markNamedPart(makeMesh(
                `shoji_${tag}_stile_${sideTag}`,
                bakeConvexEdgeHighlight(makeRoundedBox(L.stileW, frameH, L.frameD, 0.006 * S, 2, smooth)),
                matWood
            ));
            stile.position.set(sgn * (L.panelW * 0.5 - L.stileW * 0.5), frameBaseY + frameH * 0.5, 0);
            pGroup.add(stile);

            // Turned wooden feet embedding into bottom rail
            const foot = makeMesh(`shoji_${tag}_foot_${sideTag}`, footGeo, matWoodDark);
            foot.position.set(sgn * (L.panelW * 0.5 - L.stileW * 0.5), 0, 0);
            pGroup.add(foot);

            // Chunky brass kanagu corner brackets (top & bottom)
            for (const vTag of ['top', 'bot']) {
                const cy = vTag === 'top' ? (L.panelH - 0.030 * S) : (frameBaseY + 0.030 * S);
                const kanagu = makeMesh(
                    `shoji_${tag}_kanagu_${sideTag}_${vTag}`,
                    bakeConvexEdgeHighlight(makeRoundedBox(L.stileW + 0.010 * S, 0.062 * S, L.frameD + 0.008 * S, 0.004 * S, 1, 2.5)),
                    matBrass
                );
                kanagu.position.set(sgn * (L.panelW * 0.5 - L.stileW * 0.5 + 0.002 * S), cy, 0);
                pGroup.add(kanagu);
            }
        }

        // Top, bottom, and mid rails (stepped thinner in Z than stiles to prevent coplanar z-fighting)
        const railD = L.frameD - 0.004 * S;
        const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(innerW + 0.008 * S, L.railH, railD, 0.005 * S, 1, smooth));
        const topRail = makeMesh(`shoji_${tag}_rail_top`, railGeo, matWood);
        topRail.position.set(0, L.panelH - L.railH * 0.5, 0);
        const botRail = makeMesh(`shoji_${tag}_rail_bot`, railGeo, matWood);
        botRail.position.set(0, frameBaseY + L.railH * 0.5, 0);
        const midRail = makeMesh(`shoji_${tag}_rail_mid`, railGeo, matWood);
        midRail.position.set(0, midRailCenterY, 0);
        pGroup.add(topRail, botRail, midRail);

        // Lower solid wood kickboard (koshi-ita) with front and back recessed detail panels
        const kickCore = makeMesh(
            `shoji_${tag}_kickboard`,
            makeRoundedBox(innerW + 0.004 * S, L.kickH + 0.006 * S, 0.018 * S, 0.004 * S, 1, 2.4),
            matWoodDark
        );
        kickCore.position.set(0, kickBotY + L.kickH * 0.5, 0);
        pGroup.add(kickCore);

        const recessW = innerW - 0.036 * S;
        const recessH = L.kickH - 0.036 * S;
        const kickFront = makeMesh(
            `shoji_${tag}_kick_recess_f`,
            makeRecessedPanel(recessW, recessH, 0.012 * S, 0.022 * S, 0.006 * S, 0.003 * S, { upAxis: '+z' }),
            matWood
        );
        kickFront.position.set(0, kickBotY + L.kickH * 0.5, 0.012 * S);
        const kickBack = makeMesh(
            `shoji_${tag}_kick_recess_b`,
            makeRecessedPanel(recessW, recessH, 0.012 * S, 0.022 * S, 0.006 * S, 0.003 * S, { upAxis: '-z' }),
            matWood
        );
        kickBack.position.set(0, kickBotY + L.kickH * 0.5, -0.012 * S);
        pGroup.add(kickFront, kickBack);

        // Washi rice-paper sheet inside the upper window bay
        const washiMesh = markNamedPart(makeMesh(
            `shoji_${tag}_washi`,
            makeRoundedBox(innerW + 0.004 * S, winH + 0.004 * S, L.washiD, 0.002 * S, 1, 2.2),
            matWashi
        ));
        washiMesh.position.set(0, winCenterY, 0);
        pGroup.add(washiMesh);

        // Kumiko lattice muntins (vertical bars 0.014*S thick, horizontal bars 0.024*S thick -> zero coplanar z-fighting)
        const vCount = latticeDensity === 'dense' ? 4 : (latticeDensity === 'classic' ? 2 : 1);
        const hCount = latticeDensity === 'dense' ? 6 : (latticeDensity === 'classic' ? 4 : 2);
        const barW = 0.012 * S;
        const vBarD = 0.014 * S;
        const hBarD = 0.024 * S;

        if (isCenterPanel) {
            // Center panel features an authentic unobstructed Sumi-e art bay flanked by upper/lower kumiko bands
            const bandH = winH * 0.22;
            const upperSepY = winTopY - bandH;
            const lowerSepY = winBotY + bandH;

            for (const [idx, ry] of [lowerSepY, upperSepY].entries()) {
                const sep = makeMesh(
                    `shoji_${tag}_art_frame_h_${idx}`,
                    makeRoundedBox(innerW + 0.004 * S, barW * 1.25, hBarD, 0.003 * S, 1, 2.4),
                    matWood
                );
                sep.position.set(0, ry, 0);
                pGroup.add(sep);
            }

            // Vertical kumiko muntins in top and bottom transom bands only
            const bandVertGeo = makeRoundedBox(barW, bandH + 0.004 * S, vBarD, 0.003 * S, 1, 2.4);
            for (let i = 1; i <= vCount; i++) {
                const bx = -innerW * 0.5 + (innerW * i) / (vCount + 1);
                const topBar = makeMesh(`shoji_${tag}_kumiko_vt_${i}`, bandVertGeo, matWood);
                topBar.position.set(bx, winTopY - bandH * 0.5, 0);
                const botBar = makeMesh(`shoji_${tag}_kumiko_vb_${i}`, bandVertGeo, matWood);
                botBar.position.set(bx, winBotY + bandH * 0.5, 0);
                pGroup.add(topBar, botBar);
            }
            if (latticeDensity === 'dense') {
                const midBandHGeo = makeRoundedBox(innerW + 0.004 * S, barW, hBarD, 0.003 * S, 1, 2.4);
                const ht = makeMesh(`shoji_${tag}_kumiko_ht_mid`, midBandHGeo, matWood);
                ht.position.set(0, winTopY - bandH * 0.5, 0);
                const hb = makeMesh(`shoji_${tag}_kumiko_hb_mid`, midBandHGeo, matWood);
                hb.position.set(0, winBotY + bandH * 0.5, 0);
                pGroup.add(ht, hb);
                midBandHGeo.dispose();
            }
            bandVertGeo.dispose();

            // Mount Sumi-e bamboo painting decals on front (+Z) and back (-Z) of the unobstructed center art bay
            const artW = innerW * 0.86;
            const artH = (upperSepY - lowerSepY) * 0.86;
            mountSurfaceDecal(`shoji_${tag}_sumie_front`, washiMesh, matInkDecal, [artW, artH], {
                face: '+z', surfaceOffset: 0.0045, conformToSurface: false
            });
            mountSurfaceDecal(`shoji_${tag}_sumie_back`, washiMesh, matInkDecal, [artW, artH], {
                face: '-z', surfaceOffset: 0.0045, conformToSurface: false
            });
        } else {
            // Side wings carry full-height traditional kumiko lattice grids
            const vGeo = makeRoundedBox(barW, winH + 0.004 * S, vBarD, 0.003 * S, 1, 2.4);
            for (let i = 1; i <= vCount; i++) {
                const bx = -innerW * 0.5 + (innerW * i) / (vCount + 1);
                const vBar = makeMesh(`shoji_${tag}_kumiko_v_${i}`, vGeo, matWood);
                vBar.position.set(bx, winCenterY, 0);
                pGroup.add(vBar);
            }
            const hGeo = makeRoundedBox(innerW + 0.004 * S, barW, hBarD, 0.003 * S, 1, 2.4);
            for (let j = 1; j <= hCount; j++) {
                const by = winBotY + (winH * j) / (hCount + 1);
                const hBar = makeMesh(`shoji_${tag}_kumiko_h_${j}`, hGeo, matWood);
                hBar.position.set(0, by, 0);
                pGroup.add(hBar);
            }
            vGeo.dispose();
            hGeo.dispose();
        }

        railGeo.dispose();
        return pGroup;
    };

    // 1. Center static panel on animGroup
    const centerGroup = buildPanel('center', animGroup, 0, true);

    // 2. Left & Right articulated folding wings (door_l_pivot at +X, door_r_pivot at -X)
    const doorLPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [L.panelW * 0.5 + L.hingeGap * 0.5, 0, 0], {
        role: 'folding_wing', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-85, 65] }, defaultOpenRatio: foldAmount
    }));
    const doorLOff = makeOffsetGroup(doorLPivot, 'door_l_fold_offset', { rot: [0, -L.foldRad, 0] });
    buildPanel('left', doorLOff, L.panelW * 0.5 + L.hingeGap * 0.5, false);

    const doorRPivot = markNamedPart(mountPivotAtLocal('door_r_pivot', animGroup, [-L.panelW * 0.5 - L.hingeGap * 0.5, 0, 0], {
        role: 'folding_wing', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-65, 85] }, defaultOpenRatio: foldAmount
    }));
    const doorROff = makeOffsetGroup(doorRPivot, 'door_r_fold_offset', { rot: [0, L.foldRad, 0] });
    buildPanel('right', doorROff, -L.panelW * 0.5 - L.hingeGap * 0.5, false);

    // 3. Brass barrel hinges bridging center stiles and wing stiles (zero floating gap)
    const hingePinGeo = makeLatheProfile([
        [0, -0.042 * S],
        [L.rHinge * 0.85, -0.042 * S],
        [L.rHinge, -0.034 * S],
        [L.rHinge, 0.034 * S],
        [L.rHinge * 0.85, 0.042 * S],
        [0, 0.042 * S]
    ], 10);
    const hingeLeafGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.046 * S, 0.056 * S, L.frameD + 0.010 * S, 0.004 * S, 1, 2.4));
    const hingeYs = [frameBaseY + frameH * 0.24, frameBaseY + frameH * 0.78];

    for (const sgn of [-1, 1]) {
        const hTag = sgn > 0 ? 'l' : 'r';
        const hx = sgn * (L.panelW * 0.5 + L.hingeGap * 0.5);
        for (const [idx, hy] of hingeYs.entries()) {
            const pin = makeMesh(`shoji_hinge_pin_${hTag}_${idx}`, hingePinGeo, matBrass);
            pin.position.set(hx, hy, 0);
            const strap = makeMesh(`shoji_hinge_strap_${hTag}_${idx}`, hingeLeafGeo, matBrass);
            strap.position.set(hx - sgn * 0.014 * S, hy, 0);
            animGroup.add(pin, strap);
        }
    }
    hingePinGeo.dispose();
    hingeLeafGeo.dispose();

    // 4. Optional sculpted top Ranma crest + hanging Andon mini-lantern (localized <= 5% emissive for nightMode)
    let topSocketY = L.panelH;
    if (hasTopCrest) {
        const crestW = L.panelW - 0.05 * S;
        const crestBeam = markNamedPart(makeMesh(
            'shoji_ranma_crest_beam',
            bakeConvexEdgeHighlight(makeRoundedBox(crestW, 0.042 * S, L.frameD + 0.006 * S, 0.008 * S, 2, smooth)),
            matWoodDark
        ));
        crestBeam.position.set(0, L.panelH + L.crestH - 0.022 * S, 0);
        animGroup.add(crestBeam);

        const finialGeo = makeLatheProfile([
            [0, 0], [L.rFinial * 0.9, 0], [L.rFinial, 0.018 * S],
            [L.rFinial * 0.6, 0.042 * S], [L.rFinial * 0.28, 0.056 * S], [0, 0.062 * S]
        ], 10);
        for (const sgn of [-1, 1]) {
            const cTag = sgn > 0 ? 'l' : 'r';
            const postX = sgn * (crestW * 0.5 - 0.036 * S);
            const post = makeMesh(
                `shoji_crest_post_${cTag}`,
                makeRoundedBox(0.032 * S, L.crestH + 0.016 * S, L.frameD - 0.006 * S, 0.005 * S, 1, 2.4),
                matWood
            );
            post.position.set(postX, L.panelH + L.crestH * 0.5 - 0.006 * S, 0);
            const finial = makeMesh(`shoji_crest_finial_${cTag}`, finialGeo, matBrass);
            finial.position.set(postX, L.panelH + L.crestH - 0.004 * S, 0);
            animGroup.add(post, finial);
        }
        finialGeo.dispose();

        // Hanging mini-andon lantern suspended from center crest arm on +Z front
        const arm = makeMesh(
            'shoji_lantern_bracket',
            makeRoundedBox(0.026 * S, 0.022 * S, 0.13 * S, 0.005 * S, 1, 2.4),
            matBrass
        );
        arm.position.set(0, L.panelH + L.crestH - 0.022 * S, 0.055 * S);
        const lanternZ = 0.105 * S;
        const lanternY = L.panelH + L.crestH - 0.115 * S;
        const cord = makeMesh('shoji_lantern_cord', makeRoundedBox(0.008 * S, 0.048 * S, 0.008 * S, 0.002 * S, 1, 2.2), matCord);
        cord.position.set(0, L.panelH + L.crestH - 0.052 * S, lanternZ);

        const lanternCapGeo = makeLatheProfile([
            [0, 0], [0.044 * S, 0], [0.046 * S, 0.012 * S], [0.028 * S, 0.022 * S], [0, 0.024 * S]
        ], 10);
        const lanternTopCap = makeMesh('shoji_lantern_cap_top', lanternCapGeo, matWoodDark);
        lanternTopCap.position.set(0, lanternY + 0.042 * S, lanternZ);
        const lanternBotCap = makeMesh('shoji_lantern_cap_bot', lanternCapGeo, matWoodDark);
        lanternBotCap.rotation.x = Math.PI;
        lanternBotCap.position.set(0, lanternY - 0.042 * S, lanternZ);

        const lanternCoreGeo = makeLatheProfile([
            [0, -0.044 * S], [0.036 * S, -0.044 * S], [0.042 * S, 0],
            [0.036 * S, 0.044 * S], [0, 0.044 * S]
        ], 12);
        const lanternCore = markNamedPart(makeMesh('shoji_lantern_glow_core', lanternCoreGeo, matLanternGlow, false));
        lanternCore.position.set(0, lanternY, lanternZ);

        const tassel = makeMesh('shoji_lantern_tassel', makeLatheProfile([
            [0, -0.055 * S], [0.013 * S, -0.048 * S], [0.008 * S, 0], [0, 0]
        ], 8), matCord);
        tassel.position.set(0, lanternY - 0.058 * S, lanternZ);

        animGroup.add(arm, cord, lanternTopCap, lanternBotCap, lanternCore, tassel);
        lanternCapGeo.dispose();
        lanternCoreGeo.dispose();
        topSocketY = L.panelH + L.crestH;
    }

    footGeo.dispose();

    // Sockets & Analytical Colliders
    addSocket('top_stack', animGroup, [0, topSocketY, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('interior_socket', animGroup, [0, 0, 0.24 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup', 'vfx_status'] });

    addAutoCollider(centerGroup, { name: 'col_shoji_center', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(doorLOff, { name: 'col_shoji_wing_l', type: 'box', parentNode: doorLOff, layer: 'prop' });
    addAutoCollider(doorROff, { name: 'col_shoji_wing_r', type: 'box', parentNode: doorROff, layer: 'prop' });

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