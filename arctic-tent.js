// Asset: arctic_tent | Pack: arctic_tundra | OpenPoly3D V1.0 Recipe
// Archetype: nature_structure | Rig: static_diorama | Style: vinyl_chibi expedition diorama

export const meta = {
    id: 'arctic_tent',
    name: 'Arctic Expedition Tent',
    pack: 'arctic_tundra',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.1, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'night_windows', 'equippable_sockets'],
    sceneTags: ['tent', 'arctic', 'tundra', 'expedition', 'camp', 'shelter', 'snow', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'expedition_orange', options: ['expedition_orange', 'glacier_cobalt', 'polar_ochre'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        tentWidth: { type: 'number', group: 'proportion', default: 3.6, min: 3.0, max: 4.2, step: 0.3 },
        hasStoveAndSupply: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Expedition Orange Base', values: { colorway: 'expedition_orange', accentColor: '', tentWidth: 3.6, hasStoveAndSupply: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Solo Shelter', values: { colorway: 'glacier_cobalt', accentColor: '', tentWidth: 3.0, hasStoveAndSupply: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Polar Command', values: { colorway: 'polar_ochre', accentColor: '', tentWidth: 4.2, hasStoveAndSupply: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Aurora Night Camp', values: { colorway: 'expedition_orange', accentColor: '#FF9E2C', tentWidth: 3.6, hasStoveAndSupply: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Wide Glacier Bivouac', values: { colorway: 'glacier_cobalt', accentColor: '#00E5FF', tentWidth: 3.9, hasStoveAndSupply: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['arctic_sled_crate', 'polar_radio_beacon', 'glacier_ice_outcrop', 'arctic_campfire_stove'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, rand,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeTaperedTube, makeLatheProfile, makeSmoothBlob, makeSubdividedSheet,
        makeStrutBetween, bakeConvexEdgeHighlight, makeCanvasDecal,
        mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['expedition_orange', 'glacier_cobalt', 'polar_ochre'], 'expedition_orange');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const tentWidth = clamp(options.tentWidth, 3.0, 4.2, 3.6);
    const hasStoveAndSupply = options.hasStoveAndSupply !== undefined ? Boolean(options.hasStoveAndSupply) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, tentWidth, hasStoveAndSupply, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        expedition_orange: { canvas: '#E05A2B', trim: '#2E3947', stripe: '#F4D35E', flag: '#D93B3B', glow: '#FF9E2C' },
        glacier_cobalt: { canvas: '#2E6BC2', trim: '#263445', stripe: '#E8F4FC', flag: '#FF7A2F', glow: '#FFB84D' },
        polar_ochre: { canvas: '#D4942E', trim: '#3A322C', stripe: '#F2E5C6', flag: '#C93B4B', glow: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.expedition_orange;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        hasStoveAndSupply,
        plinthW: (tentWidth + 1.55) * S,
        plinthH: 0.22 * S,
        plinthD: 5.10 * S,
        snowCapH: 0.14 * S,
        snowTopY: (0.22 + 0.14 - 0.03) * S,
        tentW: tentWidth * S,
        tentH: 2.32 * S,
        tentD: 3.15 * S,
        vestW: 1.48 * S,
        vestH: 1.62 * S,
        vestD: 0.72 * S,
        rPole: 0.044 * S,
        rStake: 0.034 * S,
        rPipe: 0.095 * S
    });

    const matSnow = makeMat('mat_tent_snow', 'stone_mineral', { color: '#EEF5FB', roughness: 0.90, metalness: 0.01 });
    const matIceRock = makeMat('mat_tent_icerock', 'stone_mineral', { color: '#7892AB', roughness: 0.84, metalness: 0.04 });
    const matCanvas = makeMat('mat_tent_canvas', 'primary_surface', {
        color: pal.canvas, roughness: 0.78, metalness: 0.02,
        microKind: 'cloth_fold', weathering: roleProfile.weatheringPreset
    });
    const matTrim = makeMat('mat_tent_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.70, metalness: 0.04, microKind: 'rubber'
    });
    const matStripe = makeMat('mat_tent_stripe', 'cloth_accent', { color: pal.stripe, roughness: 0.62, metalness: 0.04 });
    const matFlag = makeMat('mat_tent_flag', 'cloth_accent', {
        color: pal.flag, roughness: 0.74, metalness: 0.02, side: THREE.DoubleSide
    });
    const matWood = makeMat('mat_tent_wood', 'wood_natural', { color: '#9C6B3F', roughness: 0.72, metalness: 0.02 });
    const matAlloy = makeMat('mat_tent_alloy', 'metal_hardware', {
        color: '#B8C4D0', roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matBrass = makeMat('mat_tent_brass', 'metal_hardware', {
        color: '#D4A24C', roughness: 0.26, metalness: 0.58, hdrMetalness: 0.90
    });
    const matDarkIron = makeMat('mat_tent_iron', 'metal_hardware', {
        color: '#3A424D', roughness: 0.34, metalness: 0.54, hdrMetalness: 0.84
    });
    const matGlow = makeMat('mat_tent_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.expedition_orange;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_tent_canvas) matByName.mat_tent_canvas.color.set(p.canvas);
        if (matByName.mat_tent_trim) matByName.mat_tent_trim.color.set(p.trim);
        if (matByName.mat_tent_stripe) matByName.mat_tent_stripe.color.set(p.stripe);
        if (matByName.mat_tent_flag) matByName.mat_tent_flag.color.set(p.flag);
        if (matByName.mat_tent_glow) {
            matByName.mat_tent_glow.color.set(g);
            setDayEmissive(matByName.mat_tent_glow, g, 0.18);
            setNightEmissive(matByName.mat_tent_glow, g, 1.45);
        }
    });

    // 1. Snow-drift miniature plinth (stepped tiers prevent coplanar Z-fighting)
    const plinthBase = markNamedPart(makeMesh(
        'tent_plinth_base',
        makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.09 * S, 2, 2.4),
        matIceRock
    ));
    plinthBase.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinthBase);

    const snowCap = markNamedPart(makeMesh(
        'tent_snow_cap',
        makeRoundedBox(L.plinthW - 0.12 * S, L.snowCapH, L.plinthD - 0.12 * S, 0.06 * S, 2, 2.5),
        matSnow
    ));
    snowCap.position.set(0, L.plinthH + L.snowCapH * 0.5 - 0.03 * S, 0);
    animGroup.add(snowCap);

    // 2. Sculpted perimeter snowdrifts strictly inside plinth bounds
    const driftSpecs = [
        [1, L.tentW * 0.48, -L.tentD * 0.34, 0.44 * S, 1.3, 0.58, 1.15],
        [2, -L.tentW * 0.46, -L.tentD * 0.40, 0.40 * S, 1.25, 0.54, 1.2],
        [3, -L.tentW * 0.48, L.tentD * 0.32, 0.34 * S, 1.15, 0.50, 1.1],
        [4, L.tentW * 0.44, L.tentD * 0.42, 0.32 * S, 1.2, 0.46, 1.05]
    ];
    for (const [di, dx, dz, rBlob, sx, sy, sz] of driftSpecs) {
        const clampedX = Math.max(-(L.plinthW * 0.44 - rBlob), Math.min(L.plinthW * 0.44 - rBlob, dx));
        const clampedZ = Math.max(-(L.plinthD * 0.44 - rBlob), Math.min(L.plinthD * 0.44 - rBlob, dz));
        const dGeo = makeSmoothBlob(rBlob, { wSeg: 10, hSeg: 8, amp: 0.12, scaleX: sx, scaleY: sy, scaleZ: sz, seed: 31 + di * 7 });
        const drift = makeMesh(`tent_snow_drift_${di}`, dGeo, matSnow);
        drift.position.set(clampedX, L.snowTopY + rBlob * sy * 0.38, clampedZ);
        drift.rotation.y = (rand() - 0.5) * 0.6;
        animGroup.add(drift);
    }

    // 3. Insulated groundsheet + vaulted expedition canvas tent body
    const baseY = L.snowTopY - 0.015 * S;
    const groundsheet = markNamedPart(makeMesh(
        'tent_groundsheet',
        makeRoundedBox(L.tentW + 0.12 * S, 0.11 * S, L.tentD + 0.16 * S, 0.04 * S, 2, 2.5),
        matTrim
    ));
    groundsheet.position.set(0, baseY + 0.055 * S, 0);
    animGroup.add(groundsheet);

    const evalTentArch = (u) => {
        const halfW = L.tentW * 0.5;
        const x = Math.cos(u * Math.PI) * halfW;
        const s = Math.sin(u * Math.PI);
        const y = Math.pow(Math.max(0, s), 0.72) * L.tentH;
        return [x, y];
    };

    const tentProfile2D = [];
    const archSteps = 14;
    for (let i = 0; i <= archSteps; i++) {
        tentProfile2D.push(evalTentArch(i / archSteps));
    }
    const canopyGeo = makeBeveledExtrude(tentProfile2D, L.tentD, 0.07 * S, {
        axis: 'z', cornerRadius: 0.10 * S, bevelSegments: 3
    });
    const canopyMesh = markNamedPart(makeMesh('tent_canopy_body', canopyGeo, matCanvas));
    canopyMesh.position.set(0, baseY + 0.06 * S, 0);
    animGroup.add(canopyMesh);

    // Lower waterproof snow-skirt collar
    const skirtMesh = makeMesh(
        'tent_snow_skirt',
        makeRoundedBox(L.tentW + 0.08 * S, 0.24 * S, L.tentD + 0.08 * S, 0.04 * S, 2, 2.5, 0.96),
        matTrim
    );
    skirtMesh.position.set(0, baseY + 0.16 * S, 0);
    animGroup.add(skirtMesh);

    // High-vis reflective horizontal trim bands on left/right lower flanks
    const stripeGeo = makeRoundedBox(0.05 * S, 0.14 * S, L.tentD * 0.88, 0.015 * S, 1, 2.5);
    for (const sgn of [-1, 1]) {
        const [sxEdge, syEdge] = evalTentArch(sgn > 0 ? 0.07 : 0.93);
        const stripe = makeMesh(`tent_reflective_band_${sgn > 0 ? 'l' : 'r'}`, stripeGeo, matStripe);
        stripe.position.set(sxEdge + sgn * 0.02 * S, baseY + 0.06 * S + syEdge, 0);
        stripe.rotation.z = sgn * 0.22;
        animGroup.add(stripe);
    }
    stripeGeo.dispose();

    // 4. External aluminum exo-frame arch ribs, ridge clamps, and spine bar
    const archZList = [-L.tentD * 0.42, 0, L.tentD * 0.42];
    const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.14 * S, 0.18 * S, 0.03 * S, 2, 2.5));
    const footSocketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.14 * S, 0.16 * S, 0.03 * S, 1, 2.5));
    for (const [ai, az] of archZList.entries()) {
        const pts = [];
        for (let k = 0; k <= 12; k++) {
            const u = k / 12;
            const [ax, ay] = evalTentArch(u);
            const nx = Math.cos(u * Math.PI);
            const ny = Math.sin(u * Math.PI);
            pts.push([ax + nx * 0.042 * S, baseY + 0.05 * S + ay + ny * 0.042 * S, az]);
        }
        const ribGeo = makeTaperedTube(pts, L.rPole, 20, 8, { capEnds: true });
        const rib = markNamedPart(makeMesh(`tent_arch_rib_${ai + 1}`, ribGeo, matAlloy));
        animGroup.add(rib);

        const clampMesh = makeMesh(`tent_ridge_clamp_${ai + 1}`, clampGeo, matBrass);
        clampMesh.position.set(0, baseY + 0.06 * S + L.tentH + 0.05 * S, az);
        animGroup.add(clampMesh);

        for (const sgn of [-1, 1]) {
            const foot = makeMesh(`tent_pole_foot_${ai + 1}_${sgn > 0 ? 'l' : 'r'}`, footSocketGeo, matDarkIron);
            foot.position.set(sgn * (L.tentW * 0.5 + 0.04 * S), baseY + 0.06 * S, az);
            animGroup.add(foot);
        }
    }
    clampGeo.dispose();
    footSocketGeo.dispose();

    const ridgeBar = markNamedPart(makeMesh(
        'tent_ridge_bar',
        bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.11 * S, L.tentD + 0.14 * S, 0.03 * S, 2, 2.5)),
        matAlloy
    ));
    ridgeBar.position.set(0, baseY + 0.06 * S + L.tentH + 0.06 * S, 0);
    animGroup.add(ridgeBar);

    // 5. Front storm vestibule (+Z), recessed entry, rolled flaps, and wooden duckboard
    const vestZ = L.tentD * 0.5 + L.vestD * 0.5 - 0.08 * S;
    const vestProfile2D = [];
    for (let i = 0; i <= 10; i++) {
        const u = i / 10;
        const vx = Math.cos(u * Math.PI) * (L.vestW * 0.5);
        const vy = Math.pow(Math.max(0, Math.sin(u * Math.PI)), 0.72) * L.vestH;
        vestProfile2D.push([vx, vy]);
    }
    const vestHood = markNamedPart(makeMesh(
        'tent_vestibule_hood',
        makeBeveledExtrude(vestProfile2D, L.vestD, 0.05 * S, { axis: 'z', cornerRadius: 0.08 * S, bevelSegments: 2 }),
        matCanvas
    ));
    vestHood.position.set(0, baseY + 0.06 * S, vestZ);
    animGroup.add(vestHood);

    const vestFrontZ = vestZ + L.vestD * 0.5;
    const entryFrame = markNamedPart(makeMesh(
        'tent_entry_frame',
        makeRecessedPanel(L.vestW * 0.72, L.vestH * 0.74, 0.24 * S, 0.10 * S, 0.18 * S, 0.02 * S),
        matTrim
    ));
    entryFrame.position.set(0, baseY + 0.06 * S + L.vestH * 0.37, vestFrontZ - 0.04 * S);
    animGroup.add(entryFrame);

    const entryGlow = makeMesh(
        'tent_entry_inner_glow',
        makeRoundedBox(L.vestW * 0.48, L.vestH * 0.52, 0.04 * S, 0.015 * S, 1, 2.6),
        matGlow,
        false
    );
    entryGlow.position.set(0, baseY + 0.06 * S + L.vestH * 0.37, vestFrontZ - 0.06 * S);
    animGroup.add(entryGlow);

    // Rolled storm door flaps tied back on left & right of vestibule entry
    const flapGeo = makeLatheProfile([
        [0, -0.52 * S], [0.095 * S, -0.50 * S], [0.105 * S, 0], [0.095 * S, 0.50 * S], [0, 0.52 * S]
    ], 10);
    const strapGeo = makeRoundedBox(0.24 * S, 0.06 * S, 0.24 * S, 0.015 * S, 1, 2.5);
    for (const sgn of [-1, 1]) {
        const fx = sgn * (L.vestW * 0.37);
        const fy = baseY + 0.06 * S + L.vestH * 0.38;
        const flap = makeMesh(`tent_door_flap_${sgn > 0 ? 'l' : 'r'}`, flapGeo, matStripe);
        flap.position.set(fx, fy, vestFrontZ + 0.05 * S);
        flap.rotation.z = sgn * 0.08;
        const strap = makeMesh(`tent_flap_strap_${sgn > 0 ? 'l' : 'r'}`, strapGeo, matBrass);
        strap.position.set(fx, fy + 0.06 * S, vestFrontZ + 0.05 * S);
        animGroup.add(flap, strap);
    }
    flapGeo.dispose();
    strapGeo.dispose();

    // Wooden entry duckboard slats (clamped strictly inside plinth)
    const slatGeo = makeRoundedBox(L.vestW * 0.78, 0.055 * S, 0.14 * S, 0.015 * S, 1, 2.5);
    for (let si = 0; si < 3; si++) {
        const sz = Math.min(L.plinthD * 0.44, vestFrontZ + (0.18 + si * 0.19) * S);
        const slat = makeMesh(`tent_duckboard_slat_${si + 1}`, slatGeo, matWood);
        slat.position.set(0, L.snowTopY + 0.025 * S, sz);
        animGroup.add(slat);
    }
    slatGeo.dispose();

    // 6. Side insulated porthole storm windows (+X and -X)
    const winU = 0.24;
    const [winEdgeX, winEdgeY] = evalTentArch(winU);
    const winSlope = Math.atan2(
        evalTentArch(winU + 0.04)[1] - evalTentArch(winU - 0.04)[1],
        evalTentArch(winU - 0.04)[0] - evalTentArch(winU + 0.04)[0]
    );
    const sideWinFrameGeo = makeRecessedPanel(0.20 * S, 0.56 * S, 0.62 * S, 0.07 * S, 0.11 * S, 0.018 * S, { upAxis: '+x' });
    const sideWinPaneGeo = makeRoundedBox(0.04 * S, 0.40 * S, 0.46 * S, 0.012 * S, 1, 2.6);
    const sideVisorGeo = makeRoundedBox(0.26 * S, 0.07 * S, 0.68 * S, 0.02 * S, 1, 2.5);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const wx = sgn * (winEdgeX + 0.03 * S);
        const wy = baseY + 0.06 * S + winEdgeY;
        const wf = makeMesh(`tent_side_win_frame_${tag}`, sideWinFrameGeo, matTrim);
        wf.position.set(wx, wy, 0.12 * S);
        wf.rotation.y = sgn > 0 ? 0 : Math.PI;
        wf.rotation.z = sgn * (Math.PI * 0.5 - winSlope) * 0.72;

        const wp = makeMesh(`tent_side_win_glow_${tag}`, sideWinPaneGeo, matGlow, false);
        wp.position.set(wx + sgn * 0.02 * S, wy, 0.12 * S);
        wp.rotation.z = sgn * (Math.PI * 0.5 - winSlope) * 0.72;

        const wv = makeMesh(`tent_side_win_visor_${tag}`, sideVisorGeo, matStripe);
        wv.position.set(wx + sgn * 0.06 * S, wy + 0.29 * S, 0.12 * S);
        wv.rotation.z = -sgn * 0.38;
        animGroup.add(wf, wp, wv);
    }
    sideWinFrameGeo.dispose();
    sideWinPaneGeo.dispose();
    sideVisorGeo.dispose();

    // 7. Rear gable vent hood & mounted spare snowshoes (-Z detail for back_34 view)
    const rearZ = -L.tentD * 0.5;
    const rearVentHood = markNamedPart(makeMesh(
        'tent_rear_vent_hood',
        makeRoundedBox(0.84 * S, 0.44 * S, 0.34 * S, 0.04 * S, 2, 2.4, 0.86),
        matTrim
    ));
    rearVentHood.position.set(0, baseY + 0.06 * S + L.tentH * 0.68, rearZ - 0.12 * S);
    rearVentHood.rotation.x = -0.18;
    animGroup.add(rearVentHood);

    const rearVentPanel = makeMesh(
        'tent_rear_vent_louver',
        makeRecessedPanel(0.62 * S, 0.28 * S, 0.16 * S, 0.06 * S, 0.10 * S, 0.015 * S, { upAxis: '-z' }),
        matDarkIron
    );
    rearVentPanel.position.set(0, baseY + 0.06 * S + L.tentH * 0.66, rearZ - 0.22 * S);
    animGroup.add(rearVentPanel);

    const snowshoeGeo = makeRoundedBox(0.28 * S, 0.72 * S, 0.055 * S, 0.10 * S, 2, 2.3);
    for (const [si, sx] of [[-0.22 * S], [0.22 * S]].map((v, idx) => [idx, v[0]])) {
        const shoe = makeMesh(`tent_rear_snowshoe_${si + 1}`, snowshoeGeo, matWood);
        shoe.position.set(sx, baseY + 0.48 * S, rearZ - 0.08 * S);
        shoe.rotation.x = 0.14;
        shoe.rotation.z = (si === 0 ? 1 : -1) * 0.12;
        animGroup.add(shoe);
    }
    snowshoeGeo.dispose();

    // 8. Tension guy-lines & snow stakes (4 corners, clamped inside plinth)
    const stakeGeo = makeLatheProfile([
        [0, 0], [L.rStake * 0.45, 0.04 * S], [L.rStake, 0.34 * S], [L.rStake * 1.35, 0.38 * S], [0, 0.41 * S]
    ], 8);
    const [eaveX, eaveY] = evalTentArch(0.18);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const ax = sx * (eaveX + 0.02 * S);
            const ay = baseY + 0.06 * S + eaveY;
            const az = sz * (L.tentD * 0.42);
            const gx = Math.max(-(L.plinthW * 0.44), Math.min(L.plinthW * 0.44, sx * (L.tentW * 0.5 + 0.56 * S)));
            const gz = Math.max(-(L.plinthD * 0.44), Math.min(L.plinthD * 0.44, sz * (L.tentD * 0.5 + 0.42 * S)));

            const stake = makeMesh(`tent_snow_stake_${tag}`, stakeGeo, matBrass);
            stake.position.set(gx, L.snowTopY - 0.06 * S, gz);
            stake.rotation.z = -sx * 0.24;
            stake.rotation.x = sz * 0.16;
            animGroup.add(stake);

            makeStrutBetween(
                `tent_guyline_${tag}`,
                [ax, ay, az],
                [gx, L.snowTopY + 0.26 * S, gz],
                0.012 * S,
                matAlloy,
                { parent: animGroup, embed: 0.02 * S }
            );
        }
    }
    stakeGeo.dispose();

    // 9. 512px Polar Expedition Emblem Decal mounted on front vestibule brow
    const emblemMat = makeCanvasDecal('mat_tent_emblem', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'maritime_compass', {
            bgColor: pal.trim, primaryColor: '#F4D35E', accentColor: pal.canvas
        });
        ctx2d.fillStyle = '#FFFFFF';
        ctx2d.font = 'bold 54px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('POLAR-07', w * 0.5, h * 0.82, w * 0.68);
    }, { width: 512, height: 512, clipCircle: true, roughness: 0.36, metalness: 0.16 });

    mountSurfaceDecal('tent_vestibule_emblem', vestHood, emblemMat, [0.42 * S, 0.42 * S], {
        face: '+z',
        shape: 'circle',
        offsetUV: [0, 0.56 * S],
        surfaceOffset: 0.006 * S,
        parent: animGroup
    });

    // 10. Hero Asymmetric Camp Gear: Stovepipe Chimney, Supply Crate, Lantern Pole & Wind Mast
    let chimneyTopPos = null;
    if (hasStoveAndSupply) {
        // 10A. Titanium stovepipe chimney on right-rear roof slope (-X, -Z)
        const [stX, stY] = evalTentArch(0.68);
        const stZ = -L.tentD * 0.22;
        const jackY = baseY + 0.06 * S + stY;
        const pipeH = 1.08 * S;

        const roofJack = makeMesh(
            'tent_stove_jack',
            makeLatheProfile([
                [0, 0], [L.rPipe * 1.95, 0.02 * S], [L.rPipe * 1.55, 0.14 * S], [L.rPipe * 1.25, 0.20 * S], [0, 0.21 * S]
            ], 12),
            matTrim
        );
        roofJack.position.set(stX, jackY - 0.08 * S, stZ);
        animGroup.add(roofJack);

        const stovePipe = markNamedPart(makeMesh(
            'tent_stovepipe',
            makeLatheProfile([
                [0, 0], [L.rPipe, 0.02 * S], [L.rPipe, pipeH - 0.06 * S], [L.rPipe * 1.18, pipeH], [0, pipeH + 0.02 * S]
            ], 12),
            matAlloy
        ));
        stovePipe.position.set(stX, jackY - 0.04 * S, stZ);
        animGroup.add(stovePipe);

        const capY = jackY - 0.04 * S + pipeH + 0.14 * S;
        const rainCap = makeMesh(
            'tent_stovepipe_cap',
            makeLatheProfile([
                [0, 0], [L.rPipe * 2.1, 0.02 * S], [L.rPipe * 1.3, 0.09 * S], [0, 0.14 * S]
            ], 12),
            matDarkIron
        );
        rainCap.position.set(stX, capY, stZ);
        animGroup.add(rainCap);

        for (const [ci, ca] of [0, 2.094, 4.188].entries()) {
            const cx = stX + Math.cos(ca) * L.rPipe * 0.92;
            const cz = stZ + Math.sin(ca) * L.rPipe * 0.92;
            makeStrutBetween(`stovepipe_cap_leg_${ci + 1}`, [cx, capY - 0.16 * S, cz], [cx, capY + 0.04 * S, cz], 0.014 * S, matDarkIron, { parent: animGroup, embed: 0.015 * S });
        }
        chimneyTopPos = [stX, capY + 0.16 * S, stZ];

        // 10B. Expedition supply crate & thermal fuel canister (+X, +Z clamped on plinth)
        const crateW = 0.72 * S, crateH = 0.46 * S, crateD = 0.52 * S;
        const crateX = Math.min(L.plinthW * 0.46 - crateW * 0.5, L.tentW * 0.5 + 0.28 * S);
        const crateZ = Math.min(L.plinthD * 0.46 - crateD * 0.5, L.tentD * 0.34);
        const crateMesh = markNamedPart(makeMesh(
            'tent_supply_crate',
            bakeConvexEdgeHighlight(makeRoundedBox(crateW, crateH, crateD, 0.035 * S, 2, 2.4)),
            matWood
        ));
        crateMesh.position.set(crateX, L.snowTopY + crateH * 0.5 - 0.02 * S, crateZ);
        crateMesh.rotation.y = -0.18;
        animGroup.add(crateMesh);

        const crateLid = makeMesh(
            'tent_supply_crate_lid',
            makeRoundedBox(crateW + 0.04 * S, 0.08 * S, crateD + 0.04 * S, 0.02 * S, 1, 2.5),
            matTrim
        );
        crateLid.position.set(crateX, L.snowTopY + crateH + 0.01 * S, crateZ);
        crateLid.rotation.y = -0.18;
        animGroup.add(crateLid);

        const jerrycan = makeMesh(
            'tent_fuel_canister',
            makeRoundedBox(0.24 * S, 0.38 * S, 0.32 * S, 0.04 * S, 2, 2.4),
            matFlag
        );
        jerrycan.position.set(crateX - 0.04 * S, L.snowTopY + crateH + 0.22 * S, crateZ);
        jerrycan.rotation.y = 0.26;
        animGroup.add(jerrycan);

        // 10C. Hanging expedition storm lantern on iron pole (-X, +Z clamped on plinth)
        const poleX = Math.max(-(L.plinthW * 0.44), -(L.vestW * 0.5 + 0.52 * S));
        const poleZ = Math.min(L.plinthD * 0.42, vestFrontZ + 0.22 * S);
        const poleTopY = L.snowTopY + 1.64 * S;
        const lanternX = poleX + 0.30 * S;

        makeStrutBetween('tent_lantern_post', [poleX, L.snowTopY - 0.04 * S, poleZ], [poleX, poleTopY, poleZ], 0.032 * S, matDarkIron, { parent: animGroup, embed: 0.02 * S });
        makeStrutBetween('tent_lantern_arm', [poleX, poleTopY - 0.02 * S, poleZ], [lanternX, poleTopY - 0.02 * S, poleZ], 0.024 * S, matDarkIron, { parent: animGroup, embed: 0.02 * S });
        makeStrutBetween('tent_lantern_chain', [lanternX, poleTopY - 0.02 * S, poleZ], [lanternX, poleTopY - 0.24 * S, poleZ], 0.012 * S, matBrass, { parent: animGroup, embed: 0.015 * S });

        const lanternCap = makeMesh(
            'tent_lantern_cap',
            makeLatheProfile([[0, 0], [0.13 * S, 0.02 * S], [0.08 * S, 0.09 * S], [0, 0.11 * S]], 10),
            matBrass
        );
        lanternCap.position.set(lanternX, poleTopY - 0.30 * S, poleZ);
        const lanternCore = markNamedPart(makeMesh(
            'tent_lantern_core',
            makeLatheProfile([[0, 0], [0.095 * S, 0.02 * S], [0.105 * S, 0.14 * S], [0.085 * S, 0.24 * S], [0, 0.25 * S]], 10),
            matGlow,
            false
        ));
        lanternCore.position.set(lanternX, poleTopY - 0.53 * S, poleZ);
        const lanternBase = makeMesh(
            'tent_lantern_base',
            makeLatheProfile([[0, 0], [0.115 * S, 0.02 * S], [0.11 * S, 0.06 * S], [0, 0.07 * S]], 10),
            matBrass
        );
        lanternBase.position.set(lanternX, poleTopY - 0.58 * S, poleZ);
        animGroup.add(lanternCap, lanternCore, lanternBase);

        // 10D. Polar wind-pennant mast on rear-left corner (+X, -Z clamped on plinth)
        const mastX = Math.min(L.plinthW * 0.43, L.tentW * 0.5 + 0.36 * S);
        const mastZ = Math.max(-(L.plinthD * 0.43), -(L.tentD * 0.5 + 0.18 * S));
        const mastTopY = L.snowTopY + 2.55 * S;
        makeStrutBetween('tent_wind_mast', [mastX, L.snowTopY - 0.04 * S, mastZ], [mastX, mastTopY, mastZ], 0.024 * S, matAlloy, { parent: animGroup, embed: 0.02 * S });

        const pennantGeo = makeSubdividedSheet(0.62 * S, 0.28 * S, 0.018 * S, {
            segX: 6, segY: 2, topWidthRatio: 1.0, bottomWidthRatio: 0.65, curveZ: 0.06 * S, centered: true
        });
        const pennant = markNamedPart(makeMesh('tent_wind_pennant', pennantGeo, matFlag));
        pennant.position.set(mastX + 0.30 * S, mastTopY - 0.18 * S, mastZ);
        pennant.rotation.y = 0.25;
        animGroup.add(pennant);
    }

    // 11. Mandatory Building Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [0, L.snowTopY, Math.min(L.plinthD * 0.48, vestFrontZ + 0.42 * S)], [0, 0, 0], {
        accepts: ['prop_small', 'pickup']
    });
    addSocket('roof_mount', animGroup, [0, baseY + 0.06 * S + L.tentH + 0.14 * S, 0], [0, 0, 0], {
        accepts: ['prop_small', 'vfx_status']
    });
    if (chimneyTopPos) {
        addSocket('vfx_exhaust', animGroup, chimneyTopPos, [0, 0, 0], {
            accepts: ['vfx_status', 'vfx_thruster']
        });
    }

    addAutoCollider([plinthBase, snowCap], { name: 'col_tent_plinth', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addAutoCollider([canopyMesh, vestHood], { name: 'col_tent_body', type: 'box', parentNode: animGroup, layer: 'architecture' });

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