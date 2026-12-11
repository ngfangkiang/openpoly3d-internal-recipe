// Asset: metal_scaffolding_frame | Pack: warehouse_logistics | OpenPoly3D V1.0 Recipe
// Modular 2m industrial steel scaffolding bay with leveling screw jacks, X-bracing, timber decks, access ladder & caged LED work light.
// Grid-locked 2.000m width (snap_left / snap_right) with shared world-height AO and day/night decoupled work-light emissives.

export const meta = {
    id: 'metal_scaffolding_frame',
    name: 'Metal Scaffolding Frame',
    pack: 'warehouse_logistics',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.15, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'climbable_ladder', 'elevated_walkway', 'work_light'],
    sceneTags: ['construction', 'scaffolding', 'industrial', 'modular', 'warehouse', 'metal', 'platform'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'galvanized_steel', options: ['galvanized_steel', 'safety_yellow', 'industrial_blue'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        frameHeight: { type: 'number', group: 'proportion', default: 2.8, min: 2.2, max: 3.4, step: 0.2 },
        deckTiers: { type: 'number', group: 'structure', default: 2, min: 1, max: 2, step: 1 },
        hasLadderAndLight: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Galvanized 2-Tier Bay', values: { colorway: 'galvanized_steel', accentColor: '', frameHeight: 2.8, deckTiers: 2, hasLadderAndLight: true, nightMode: false } },
        compact_min: { label: 'Compact Single Deck', values: { colorway: 'galvanized_steel', accentColor: '', frameHeight: 2.2, deckTiers: 1, hasLadderAndLight: false, nightMode: false } },
        grand_max: { label: 'Tall Safety-Yellow Rig', values: { colorway: 'safety_yellow', accentColor: '', frameHeight: 3.4, deckTiers: 2, hasLadderAndLight: true, nightMode: false } },
        night_or_state: { label: 'Night Shift Lit Bay', values: { colorway: 'galvanized_steel', accentColor: '#FFB84D', frameHeight: 2.8, deckTiers: 1, hasLadderAndLight: true, nightMode: true } },
        alt_silhouette: { label: 'Blue Open Frame', values: { colorway: 'industrial_blue', accentColor: '#FF9E2C', frameHeight: 3.2, deckTiers: 1, hasLadderAndLight: false, nightMode: false } }
    },
    relatedAssets: ['industrial_pallet_rack', 'construction_safety_barrier', 'steel_cargo_catwalk', 'site_floodlight_tower'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, lodSeg, strictLayout,
        inferSpatialPropRoleProfile, makeMat, makeMesh, makeStrutBetween,
        makeRoundedBox, makeLatheProfile, makeRecessedPanel,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['galvanized_steel', 'safety_yellow', 'industrial_blue'], 'galvanized_steel');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const frameHeight = clamp(options.frameHeight, 2.2, 3.4, 2.8);
    const deckTiers = clampInt(options.deckTiers, 1, 2, 2);
    const hasLadderAndLight = options.hasLadderAndLight !== undefined ? Boolean(options.hasLadderAndLight) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, frameHeight, deckTiers, hasLadderAndLight, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: 'modular_2m_kit', sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        galvanized_steel: { steel: '#9AA6B2', coupler: '#3A414A', plank: '#A87B4B', hazard: '#E8A825', rubber: '#262A30', light: '#FFF2CC' },
        safety_yellow: { steel: '#D99B26', coupler: '#343A42', plank: '#9C6B3F', hazard: '#2D323A', rubber: '#23272D', light: '#FFCC66' },
        industrial_blue: { steel: '#34649A', coupler: '#383F48', plank: '#A47548', hazard: '#E59A24', rubber: '#24292F', light: '#A8E6FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.galvanized_steel;
    const lightHex = resolveHex(accentColor, pal.light);

    const guardH = 0.94;
    const topDeckY = frameHeight - guardH;
    const midDeckY = Math.max(0.72, topDeckY * 0.48);

    const L = strictLayout({
        bayW: 2.0,
        bayD: 1.04,
        frameH: frameHeight,
        guardH,
        topDeckY,
        midDeckY,
        postX: 0.91,
        postZ: 0.44,
        rPost: 0.032,
        rLedger: 0.024,
        rBrace: 0.017,
        basePadH: 0.024,
        basePlateH: 0.018,
        screwJackH: 0.14,
        plankThick: 0.044,
        plankDepth: 0.24,
        toeBoardH: 0.13,
        deckTiers,
        hasLadderAndLight
    });

    const smooth = roleProfile.smoothness || 2.4;
    const weath = roleProfile.weatheringPreset || 'subtle';

    const matSteel = makeMat('mat_scaff_steel', 'primary_surface', {
        color: pal.steel, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86,
        microTexture: true, microKind: 'metal', weathering: weath, aoYRange: [0, L.frameH]
    });
    const matCoupler = makeMat('mat_scaff_coupler', 'metal_hardware', {
        color: pal.coupler, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.90,
        microTexture: true, microKind: 'metal', weathering: weath, aoYRange: [0, L.frameH]
    });
    const matPlank = makeMat('mat_scaff_plank', 'wood_natural', {
        color: pal.plank, roughness: 0.78, metalness: 0.02,
        microTexture: true, microKind: 'wood', weathering: 'subtle'
    });
    const matHazard = makeMat('mat_scaff_hazard', 'secondary_trim', {
        color: pal.hazard, roughness: 0.50, metalness: 0.08,
        microTexture: true, microKind: 'panel_lines', aoYRange: [0, L.frameH]
    });
    const matRubber = makeMat('mat_scaff_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.88, metalness: 0.02,
        microTexture: true, microKind: 'rubber'
    });
    const matGlass = makeMat('mat_scaff_glass', 'glass_clear', {
        color: '#D4EEFF', roughness: 0.12, metalness: 0.15,
        transparent: true, opacity: 0.42, depthWrite: false
    });
    const matLight = makeMat('mat_scaff_light', 'emissive_core', {
        color: lightHex, roughness: 0.14, metalness: 0.05,
        emissive: lightHex, emissiveIntensity: nightMode ? 1.65 : 0.22,
        dayEmissive: lightHex, dayEmissiveIntensity: 0.22,
        nightEmissive: lightHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    const matSignDecal = makeCanvasDecal('mat_scaff_sign_decal', (ctx, w, h) => {
        ctx.fillStyle = '#F2B729';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#1E2228';
        const stripeW = 34;
        for (let sx = -h; sx < w + h; sx += stripeW * 2) {
            ctx.beginPath();
            ctx.moveTo(sx, 0);
            ctx.lineTo(sx + stripeW, 0);
            ctx.lineTo(sx + stripeW - 26, 36);
            ctx.lineTo(sx - 26, 36);
            ctx.closePath();
            ctx.fill();
            ctx.beginPath();
            ctx.moveTo(sx, h - 36);
            ctx.lineTo(sx + stripeW, h - 36);
            ctx.lineTo(sx + stripeW - 26, h);
            ctx.lineTo(sx - 26, h);
            ctx.closePath();
            ctx.fill();
        }
        ctx.strokeStyle = '#1E2228';
        ctx.lineWidth = 10;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = '#1E2228';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.font = 'bold 54px sans-serif';
        ctx.fillText('CAUTION', w * 0.5, h * 0.40, w - 64);
        ctx.font = 'bold 34px sans-serif';
        ctx.fillText('MAX LOAD 250 KG', w * 0.5, h * 0.67, w - 64);
    }, { width: 512, height: 256, roughness: 0.48, metalness: 0.04, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.galvanized_steel;
        const lh = rHex(applied.accentColor, p.light);
        if (matByName.mat_scaff_steel) matByName.mat_scaff_steel.color.set(p.steel);
        if (matByName.mat_scaff_coupler) matByName.mat_scaff_coupler.color.set(p.coupler);
        if (matByName.mat_scaff_plank) matByName.mat_scaff_plank.color.set(p.plank);
        if (matByName.mat_scaff_hazard) matByName.mat_scaff_hazard.color.set(p.hazard);
        if (matByName.mat_scaff_light) {
            matByName.mat_scaff_light.color.set(lh);
            setDayEmissive(matByName.mat_scaff_light, lh, 0.22);
            setNightEmissive(matByName.mat_scaff_light, lh, 1.65);
        }
    });

    const postSeg = lodSeg(12, 8);
    const padGeo = makeRoundedBox(0.15, L.basePadH, 0.15, 0.008, { segments: 1, smoothness: smooth });
    const plateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.136, L.basePlateH, 0.136, 0.006, { segments: 1, smoothness: smooth }));
    const jackGeo = makeLatheProfile([
        [0, 0], [0.026, 0], [0.026, 0.05], [0.048, 0.056], [0.048, 0.076],
        [0.026, 0.082], [0.026, L.screwJackH], [0, L.screwJackH]
    ], postSeg);

    const postBotY = L.basePadH + L.basePlateH + L.screwJackH - 0.014;
    const postLen = L.frameH - postBotY;
    const postGeo = makeLatheProfile([
        [0, 0], [L.rPost * 1.16, 0], [L.rPost * 1.16, 0.04], [L.rPost, 0.048],
        [L.rPost, postLen - 0.07], [L.rPost * 0.72, postLen - 0.062],
        [L.rPost * 0.72, postLen], [0, postLen]
    ], postSeg);

    const rosetteGeo = makeLatheProfile([
        [0, -0.012], [L.rPost * 1.68, -0.012], [L.rPost * 1.76, -0.005],
        [L.rPost * 1.76, 0.005], [L.rPost * 1.68, 0.012], [0, 0.012]
    ], postSeg);

    const collarYs = [0.24, L.topDeckY - 0.056, L.topDeckY + 0.46, L.frameH - 0.09];
    if (L.deckTiers >= 2) collarYs.push(L.midDeckY - 0.056);

    const corners = [
        { tag: 'fl', sx: -1, sz: 1 },
        { tag: 'fr', sx: 1, sz: 1 },
        { tag: 'bl', sx: -1, sz: -1 },
        { tag: 'br', sx: 1, sz: -1 }
    ];

    for (const c of corners) {
        const px = c.sx * L.postX;
        const pz = c.sz * L.postZ;

        const pad = makeMesh(`base_pad_${c.tag}`, padGeo, matRubber);
        pad.position.set(px, L.basePadH * 0.5, pz);
        animGroup.add(pad);

        const plate = makeMesh(`base_plate_${c.tag}`, plateGeo, matCoupler);
        plate.position.set(px, L.basePadH + L.basePlateH * 0.5 - 0.003, pz);
        animGroup.add(plate);

        const jack = makeMesh(`screw_jack_${c.tag}`, jackGeo, matCoupler);
        jack.position.set(px, L.basePadH + L.basePlateH - 0.006, pz);
        animGroup.add(jack);

        const post = markNamedPart(makeMesh(`scaffold_post_${c.tag}`, postGeo, matSteel));
        post.position.set(px, postBotY, pz);
        animGroup.add(post);

        for (let ci = 0; ci < collarYs.length; ci++) {
            const ros = makeMesh(`ringlock_${c.tag}_${ci + 1}`, rosetteGeo, matCoupler);
            ros.position.set(px, collarYs[ci], pz);
            animGroup.add(ros);
        }
    }
    padGeo.dispose();
    plateGeo.dispose();
    jackGeo.dispose();
    postGeo.dispose();
    rosetteGeo.dispose();

    // Horizontal ledgers span exact 2.000m with flat X mating faces for seamless 2m tiling
    const ledgerGeo = makeRoundedBox(L.bayW, L.rLedger * 2, L.rLedger * 2, 0.011, { segments: 2, smoothness: 2.2, flatAxes: ['x'] });
    const couplerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.084, 0.072, 0.084, 0.010, { segments: 1, smoothness: smooth }));
    const ledgerLevels = [
        { name: 'base', y: 0.24 },
        { name: 'top_deck', y: L.topDeckY - 0.056 },
        { name: 'mid_rail', y: L.topDeckY + 0.46 },
        { name: 'top_rail', y: L.frameH - 0.09 }
    ];
    if (L.deckTiers >= 2) ledgerLevels.push({ name: 'mid_deck', y: L.midDeckY - 0.056 });

    for (const lv of ledgerLevels) {
        for (const [sideTag, sz] of [['front', 1], ['back', -1]]) {
            const ledger = markNamedPart(makeMesh(`ledger_${lv.name}_${sideTag}`, ledgerGeo, matSteel));
            ledger.position.set(0, lv.y, sz * L.postZ);
            animGroup.add(ledger);

            if (lv.name === 'top_deck' || lv.name === 'top_rail') {
                for (const [cTag, sx] of [['l', -1], ['r', 1]]) {
                    const clampMesh = makeMesh(`coupler_${lv.name}_${sideTag}_${cTag}`, couplerGeo, matCoupler);
                    clampMesh.position.set(sx * L.postX, lv.y, sz * L.postZ);
                    animGroup.add(clampMesh);
                }
            }
        }
    }
    ledgerGeo.dispose();
    couplerGeo.dispose();

    // End-frame transoms and deck support crossbars
    const endTransomGeo = makeRoundedBox(L.rLedger * 2, L.rLedger * 2, L.postZ * 2 + 0.04, 0.010, { segments: 2, smoothness: 2.2 });
    const supportBeamGeo = makeRoundedBox(0.046, 0.052, L.postZ * 2 + 0.02, 0.008, { segments: 1, smoothness: smooth });
    const transomYs = [0.24, L.topDeckY - 0.056, L.frameH - 0.09];
    if (L.deckTiers >= 2) transomYs.push(L.midDeckY - 0.056);

    for (let ti = 0; ti < transomYs.length; ti++) {
        const ty = transomYs[ti];
        for (const [tag, sx] of [['l', -1], ['r', 1]]) {
            const tr = makeMesh(`end_transom_${tag}_${ti + 1}`, endTransomGeo, matSteel);
            tr.position.set(sx * L.postX, ty, 0);
            animGroup.add(tr);
        }
    }
    endTransomGeo.dispose();

    // Diagonal X-bracing on back face (offset in Z to prevent coplanar intersection) + side end-frame diagonals
    const braceBackZ1 = -L.postZ - 0.030;
    const braceBackZ2 = -L.postZ - 0.054;
    const braceBotY = 0.24;
    const braceTopY = L.topDeckY - 0.056;

    const backBraceA = markNamedPart(makeStrutBetween('xbrace_back_a', [-L.postX, braceBotY, braceBackZ1], [L.postX, braceTopY, braceBackZ1], L.rBrace, matSteel, { embed: 0.02, radialSeg: 8, parent: animGroup }));
    const backBraceB = markNamedPart(makeStrutBetween('xbrace_back_b', [L.postX, braceBotY, braceBackZ2], [-L.postX, braceTopY, braceBackZ2], L.rBrace, matSteel, { embed: 0.02, radialSeg: 8, parent: animGroup }));
    if (backBraceA && backBraceB) {
        const centerBoss = makeMesh('xbrace_center_boss', bakeConvexEdgeHighlight(makeRoundedBox(0.072, 0.072, 0.064, 0.012, { segments: 1, smoothness: smooth })), matCoupler);
        centerBoss.position.set(0, (braceBotY + braceTopY) * 0.5, (braceBackZ1 + braceBackZ2) * 0.5);
        animGroup.add(centerBoss);
    }

    for (const [tag, sx] of [['l', -1], ['r', 1]]) {
        const sideX = sx * (L.postX - 0.028);
        makeStrutBetween(`side_brace_${tag}`, [sideX, braceBotY, -L.postZ], [sideX, braceTopY, L.postZ], L.rBrace * 0.92, matSteel, { embed: 0.02, radialSeg: 8, parent: animGroup });
    }

    // Working decks: aligned support beams + 3 seated timber planks + steel end cleats + safety toe-boards
    const deckPlankGeo = makeRoundedBox(1.88, L.plankThick, L.plankDepth, 0.008, { segments: 1, smoothness: smooth });
    const cleatGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068, L.plankThick + 0.016, L.plankDepth + 0.012, 0.006, { segments: 1, smoothness: smooth }));
    const activeDeckYs = L.deckTiers >= 2 ? [L.midDeckY, L.topDeckY] : [L.topDeckY];

    for (let di = 0; di < activeDeckYs.length; di++) {
        const dy = activeDeckYs[di];
        const tierName = di === activeDeckYs.length - 1 ? 'top' : 'mid';
        for (const [bi, bx] of [[-0.36, 'l'], [0.36, 'r']]) {
            const sb = makeMesh(`deck_beam_${tierName}_${bx}`, supportBeamGeo, matCoupler);
            sb.position.set(bi, dy - 0.056, 0);
            animGroup.add(sb);
        }

        const plankZs = [-0.27, 0.0, 0.27];
        for (let pi = 0; pi < plankZs.length; pi++) {
            const plank = markNamedPart(makeMesh(`deck_plank_${tierName}_${pi + 1}`, deckPlankGeo, matPlank));
            plank.position.set(0, dy - L.plankThick * 0.5 - 0.008, plankZs[pi]);
            plank.rotation.z = (rand() - 0.5) * 0.008;
            animGroup.add(plank);

            for (const [ct, sx] of [['l', -1], ['r', 1]]) {
                const cl = makeMesh(`plank_cleat_${tierName}_${pi + 1}_${ct}`, cleatGeo, matCoupler);
                cl.position.set(sx * 0.89, dy - L.plankThick * 0.5 - 0.008, plankZs[pi]);
                animGroup.add(cl);
            }
        }
    }
    supportBeamGeo.dispose();
    deckPlankGeo.dispose();
    cleatGeo.dispose();

    // Upper safety toe-boards (front and back)
    const toeGeo = makeRoundedBox(1.84, L.toeBoardH, 0.030, 0.006, { segments: 1, smoothness: smooth });
    for (const [sideTag, sz] of [['front', 1], ['back', -1]]) {
        const toe = markNamedPart(makeMesh(`toe_board_${sideTag}`, toeGeo, matHazard));
        toe.position.set(0, L.topDeckY + L.toeBoardH * 0.5 - 0.008, sz * (L.postZ - 0.028));
        animGroup.add(toe);
    }
    toeGeo.dispose();

    // Optional access ladder, hazard sign placard & clamp-on caged LED work light
    if (L.hasLadderAndLight) {
        const ladX1 = 0.34;
        const ladX2 = 0.74;
        const ladBotZ = L.postZ + 0.14;
        const ladTopZ = L.postZ + 0.036;
        const ladTopY = L.topDeckY + 0.42;

        makeStrutBetween('ladder_stile_l', [ladX1, 0.012, ladBotZ], [ladX1, ladTopY, ladTopZ], 0.019, matSteel, { embed: 0.01, radialSeg: 8, parent: animGroup });
        makeStrutBetween('ladder_stile_r', [ladX2, 0.012, ladBotZ], [ladX2, ladTopY, ladTopZ], 0.019, matSteel, { embed: 0.01, radialSeg: 8, parent: animGroup });

        const hookGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.038, 0.065, 0.092, 0.008, { segments: 1, smoothness: smooth }));
        for (const [ht, hx] of [['l', ladX1], ['r', ladX2]]) {
            const hook = makeMesh(`ladder_hook_${ht}`, hookGeo, matCoupler);
            hook.position.set(hx, L.topDeckY - 0.03, L.postZ + 0.016);
            animGroup.add(hook);
        }
        hookGeo.dispose();

        const rungCount = Math.max(5, Math.floor((L.topDeckY - 0.16) / 0.28));
        for (let ri = 0; ri < rungCount; ri++) {
            const t = (ri + 0.65) / (rungCount + 0.3);
            const ry = 0.06 + t * (ladTopY - 0.22);
            const rz = ladBotZ + (ladTopZ - ladBotZ) * ((ry - 0.012) / (ladTopY - 0.012));
            makeStrutBetween(`ladder_rung_${ri + 1}`, [ladX1, ry, rz], [ladX2, ry, rz], 0.013, matCoupler, { embed: 0.015, radialSeg: 8, parent: animGroup });
        }

        // Front guardrail safety sign plate with canvas decal
        const signX = -0.34;
        const signY = L.topDeckY + 0.46;
        const signZ = L.postZ + 0.034;
        const signPlate = markNamedPart(makeMesh('hazard_sign_plate', bakeConvexEdgeHighlight(makeRoundedBox(0.56, 0.28, 0.022, 0.006, { segments: 1, smoothness: smooth })), matCoupler));
        signPlate.position.set(signX, signY, signZ);
        animGroup.add(signPlate);
        mountSurfaceDecal('hazard_sign_decal', signPlate, matSignDecal, [0.52, 0.24], { face: '+z', surfaceOffset: 0.0045 });

        const signClampGeo = makeRoundedBox(0.044, 0.056, 0.064, 0.006, { segments: 1, smoothness: smooth });
        for (const [st, dx] of [['l', -0.20], ['r', 0.20]]) {
            const sc = makeMesh(`sign_clamp_${st}`, signClampGeo, matCoupler);
            sc.position.set(signX + dx, signY, L.postZ + 0.010);
            animGroup.add(sc);
        }
        signClampGeo.dispose();

        // Clamp-on caged LED work light at top-left front corner
        const lampX = -0.78;
        const lampY = L.frameH - 0.10;
        const lampZ = L.postZ + 0.088;
        const lampBracket = makeMesh('work_light_clamp', makeRoundedBox(0.072, 0.078, 0.11, 0.008, { segments: 1, smoothness: smooth }), matCoupler);
        lampBracket.position.set(lampX, lampY, L.postZ + 0.026);
        animGroup.add(lampBracket);

        const lampHousing = markNamedPart(makeMesh('work_light_housing', makeRecessedPanel(0.22, 0.16, 0.095, 0.024, 0.048, 0.010, { face: '+z' }), matHazard));
        lampHousing.position.set(lampX, lampY + 0.06, lampZ);
        lampHousing.rotation.x = 0.18;
        animGroup.add(lampHousing);

        const ledEmitter = markNamedPart(makeMesh('work_light_emitter', makeRoundedBox(0.162, 0.104, 0.022, 0.004, { segments: 1, smoothness: 2.2 }), matLight, false));
        ledEmitter.position.set(0, 0, 0.016);
        lampHousing.add(ledEmitter);

        const lensMesh = makeMesh('work_light_lens', makeRoundedBox(0.172, 0.114, 0.010, 0.003, { segments: 1, smoothness: 2.2 }), matGlass, false);
        lensMesh.position.set(0, 0, 0.044);
        lampHousing.add(lensMesh);

        for (const [gi, gy] of [['top', 0.032], ['bot', -0.032]]) {
            makeStrutBetween(`work_light_guard_${gi}`, [-0.096, gy, 0.056], [0.096, gy, 0.056], 0.005, matCoupler, { embed: 0.006, radialSeg: 6, parent: lampHousing });
        }
    }

    // Standard 2m modular snap sockets + top/deck prop slots
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('top_stack', animGroup, [0, L.frameH, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('deck_slot_1', animGroup, [-0.45, L.topDeckY, 0], [0, 0, 0], { accepts: ['prop_small', 'tool', 'pickup'] });
    addSocket('deck_slot_2', animGroup, [0.45, L.topDeckY, 0], [0, 0, 0], { accepts: ['prop_small', 'tool', 'pickup'] });

    addAutoCollider(animGroup, { name: 'col_scaffolding_frame', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}