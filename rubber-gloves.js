// Asset: rubber_gloves | Pack: ecommerce_product | OpenPoly3D V1.0 Recipe
// Sculpted pair of heavy-duty rubber gloves with double-walled bellows gauntlets,
// textured palm grip pads, 5-finger curved anatomy, optional cuff hanger clips, and studio display plinth.

export const meta = {
    id: 'rubber_gloves',
    name: 'Heavy-Duty Rubber Gloves',
    pack: 'ecommerce_product',
    archetype: 'web3d_showcase',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.58, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['web3d_showcase', 'commercial_product'],
    sceneTags: ['rubber', 'gloves', 'cleaning', 'protective', 'ecommerce', 'product', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'classic_yellow', options: ['classic_yellow', 'nitrile_cobalt', 'rose_coral', 'lab_mint'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        cuffLength: { type: 'number', group: 'proportion', default: 0.24, min: 0.16, max: 0.34, step: 0.02 },
        hasPedestal: { type: 'boolean', group: 'structure', default: true },
        hasHangerClip: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Classic Yellow Studio Pair',
            values: { colorway: 'classic_yellow', accentColor: '', cuffLength: 0.24, hasPedestal: true, hasHangerClip: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Mint Countertop',
            values: { colorway: 'lab_mint', accentColor: '', cuffLength: 0.16, hasPedestal: false, hasHangerClip: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Long Gauntlet Industrial',
            values: { colorway: 'nitrile_cobalt', accentColor: '', cuffLength: 0.34, hasPedestal: true, hasHangerClip: true, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Night Showcase Display',
            values: { colorway: 'nitrile_cobalt', accentColor: '#00E5FF', cuffLength: 0.26, hasPedestal: true, hasHangerClip: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Coral Tray Edition',
            values: { colorway: 'rose_coral', accentColor: '#FF9E2C', cuffLength: 0.30, hasPedestal: false, hasHangerClip: true, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['scrub_brush_caddy', 'dish_soap_dispenser', 'microfiber_towel_stack', 'cleaning_bucket_set'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, lodSeg, strictLayout,
        inferSpatialPropRoleProfile, makeMat, makeMesh,
        mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['classic_yellow', 'nitrile_cobalt', 'rose_coral', 'lab_mint'], 'classic_yellow');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const cuffLength = clamp(options.cuffLength, 0.16, 0.34, 0.24);
    const hasPedestal = options.hasPedestal !== undefined ? Boolean(options.hasPedestal) : true;
    const hasHangerClip = options.hasHangerClip !== undefined ? Boolean(options.hasHangerClip) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, cuffLength, hasPedestal, hasHangerClip, nightMode, scale: S });

    const PALETTES = {
        classic_yellow: { rubber: '#F2C12E', grip: '#D98A16', liner: '#FFF4D6', plinth: '#252A34', metal: '#B8C4D0', glow: '#FF9E2C' },
        nitrile_cobalt: { rubber: '#2F6FD6', grip: '#1D4999', liner: '#DCE8F8', plinth: '#222832', metal: '#C2CDD8', glow: '#00E5FF' },
        rose_coral: { rubber: '#E86A7A', grip: '#B84355', liner: '#FCE6EA', plinth: '#2B252A', metal: '#D4A24C', glow: '#FF8A80' },
        lab_mint: { rubber: '#3FB38A', grip: '#267A5D', liner: '#E4F7F0', plinth: '#242E30', metal: '#B8C4D0', glow: '#3FB950' }
    };
    const pal = PALETTES[colorway] || PALETTES.classic_yellow;
    const glowHex = resolveHex(accentColor, pal.glow);

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const L = strictLayout({
        S,
        plinthW: (hasPedestal ? 0.88 : 0.78) * S,
        plinthH: (hasPedestal ? 0.15 : 0.048) * S,
        plinthD: (hasPedestal ? 0.48 : 0.38) * S,
        gloveSpacingX: 0.215 * S,
        cuffH: cuffLength * S,
        rCuffBot: 0.105 * S,
        rWrist: 0.072 * S,
        rBead: 0.013 * S,
        wallThick: 0.011 * S,
        palmW: 0.215 * S,
        palmH: 0.245 * S,
        palmD: 0.088 * S,
        rPeg: 0.022 * S,
        baseClearY: (hasPedestal ? 0.15 : 0.048) * S
    });

    const matRubber = makeMat('mat_glove_rubber', 'primary_surface', {
        color: pal.rubber, roughness: 0.34, metalness: 0.02,
        hdrClearcoat: 0.52, hdrClearcoatRoughness: 0.24,
        microKind: 'rubber', normalScale: 0.32, aoMode: 'warm'
    });
    const matGrip = makeMat('mat_glove_grip', 'secondary_trim', {
        color: pal.grip, roughness: 0.76, metalness: 0.02,
        microKind: 'knurled_grip', normalScale: 0.65, aoMode: 'warm'
    });
    const matLiner = makeMat('mat_glove_liner', 'cloth_accent', {
        color: pal.liner, roughness: 0.88, metalness: 0.0,
        microKind: 'cloth_fold', normalScale: 0.45, aoMode: 'warm'
    });
    const matPlinth = makeMat('mat_showcase_plinth', 'secondary_trim', {
        color: pal.plinth, roughness: 0.84, metalness: 0.04,
        microKind: 'rubber', normalScale: 0.38, aoMode: 'cool'
    });
    const matMetal = makeMat('mat_showcase_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matGlow = makeMat('mat_showcase_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.classic_yellow;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_glove_rubber) matByName.mat_glove_rubber.color.set(p.rubber);
        if (matByName.mat_glove_grip) matByName.mat_glove_grip.color.set(p.grip);
        if (matByName.mat_glove_liner) matByName.mat_glove_liner.color.set(p.liner);
        if (matByName.mat_showcase_plinth) matByName.mat_showcase_plinth.color.set(p.plinth);
        if (matByName.mat_showcase_metal) matByName.mat_showcase_metal.color.set(p.metal);
        if (matByName.mat_showcase_glow) {
            matByName.mat_showcase_glow.color.set(g);
            setDayEmissive(matByName.mat_showcase_glow, g, 0.28);
            setNightEmissive(matByName.mat_showcase_glow, g, 1.45);
        }
    });

    // ---- Base / Display Plinth or Compact Countertop Tray ----
    const baseMesh = markNamedPart(makeMesh(
        hasPedestal ? 'display_plinth' : 'countertop_tray',
        makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, (hasPedestal ? 0.032 : 0.018) * S, 3, roleProfile.smoothness),
        matPlinth
    ));
    baseMesh.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(baseMesh);

    const trayRecess = makeMesh(
        'drip_tray_recess',
        makeRecessedPanel(L.plinthW * 0.86, 0.026 * S, L.plinthD * 0.78, 0.026 * S, 0.016 * S, 0.005 * S, { upAxis: '+y' }),
        matPlinth
    );
    trayRecess.position.set(0, L.plinthH - 0.004 * S, 0);
    animGroup.add(trayRecess);

    if (hasPedestal) {
        const footGeo = makeRoundedBox(0.095 * S, 0.024 * S, 0.095 * S, 0.009 * S, 2, roleProfile.smoothness);
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const foot = makeMesh(`plinth_foot_${sx > 0 ? 'r' : 'l'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matMetal);
                foot.position.set(sx * (L.plinthW * 0.41), 0.012 * S, sz * (L.plinthD * 0.37));
                animGroup.add(foot);
            }
        }
        footGeo.dispose();

        const ledStrip = markNamedPart(makeMesh(
            'plinth_led_strip',
            makeRoundedBox(L.plinthW * 0.74, 0.012 * S, 0.016 * S, 0.004 * S, 2, 2.5),
            matGlow,
            false
        ));
        ledStrip.position.set(0, L.plinthH * 0.24, L.plinthD * 0.5 + 0.002 * S);
        animGroup.add(ledStrip);

        const rearVent = makeMesh(
            'plinth_rear_vent',
            makeRecessedPanel(L.plinthW * 0.52, L.plinthH * 0.52, 0.032 * S, 0.022 * S, 0.018 * S, 0.005 * S, { upAxis: '-z' }),
            matMetal
        );
        rearVent.position.set(0, L.plinthH * 0.52, -L.plinthD * 0.5 + 0.006 * S);
        animGroup.add(rearVent);

        const plaqueHousing = markNamedPart(makeMesh(
            'spec_plaque_bezel',
            makeRoundedBox(0.32 * S, 0.078 * S, 0.034 * S, 0.010 * S, 2, 2.6),
            matMetal
        ));
        mountOnBounds(plaqueHousing, baseMesh, '+z', 0.010 * S, [0, 0.012 * S, 0], animGroup);

        const matPlaque = makeCanvasDecal('mat_glove_plaque_decal', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#121720';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = glowHex;
            ctx2d.lineWidth = 7;
            ctx2d.strokeRect(10, 10, w - 20, h - 20);
            ctx2d.fillStyle = '#FFFFFF';
            ctx2d.font = 'bold 42px sans-serif';
            ctx2d.textAlign = 'center';
            ctx2d.textBaseline = 'middle';
            ctx2d.fillText('GRIP-TEX PRO', w * 0.5, h * 0.38, w - 56);
            ctx2d.fillStyle = glowHex;
            ctx2d.font = 'bold 26px sans-serif';
            ctx2d.fillText('HEAVY-DUTY RUBBER', w * 0.5, h * 0.72, w - 56);
        }, {
            width: 512, height: 144, transparent: false,
            dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
            nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
        });
        mountSurfaceDecal('spec_plaque_face', plaqueHousing, matPlaque, [0.275 * S, 0.056 * S], {
            face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
        });
    }

    // ---- Shared Glove Geometry Builder ----
    const pegH = L.cuffH + L.palmH * 0.62;
    const pegGeo = makeLatheProfile([
        [0, 0],
        [L.rPeg * 2.1, 0],
        [L.rPeg * 2.1, 0.018 * S],
        [L.rPeg * 1.15, 0.032 * S],
        [L.rPeg, pegH * 0.86],
        [L.rPeg * 1.28, pegH * 0.94],
        [L.rPeg * 0.92, pegH],
        [0, pegH]
    ], lodSeg(16, 10));

    const cuffStartY = 0.042 * S;
    const gauntletPts = [
        [L.rCuffBot, 0],
        [L.rCuffBot * 0.96, L.cuffH * 0.14],
        [L.rCuffBot * 0.99, L.cuffH * 0.22],
        [L.rCuffBot * 0.90, L.cuffH * 0.36],
        [L.rCuffBot * 0.94, L.cuffH * 0.44],
        [L.rCuffBot * 0.84, L.cuffH * 0.60],
        [L.rCuffBot * 0.87, L.cuffH * 0.68],
        [L.rWrist * 1.04, L.cuffH * 0.86],
        [L.rWrist, L.cuffH],
        [L.rWrist - L.wallThick, L.cuffH],
        [L.rCuffBot * 0.86 - L.wallThick, L.cuffH * 0.52],
        [L.rCuffBot - L.wallThick, 0],
        [L.rCuffBot, 0]
    ];
    const gauntletGeo = makeLatheProfile(gauntletPts, lodSeg(20, 12), [1.14, 1.0, 0.84]);

    const linerGeo = makeLatheProfile([
        [L.rCuffBot - L.wallThick * 0.55, 0.008 * S],
        [L.rCuffBot * 0.92 - L.wallThick * 0.55, L.cuffH * 0.32],
        [L.rCuffBot * 0.92 - L.wallThick * 1.35, L.cuffH * 0.32],
        [L.rCuffBot - L.wallThick * 1.35, 0.008 * S],
        [L.rCuffBot - L.wallThick * 0.55, 0.008 * S]
    ], lodSeg(18, 10), [1.13, 1.0, 0.83]);

    const beadGeo = new THREE.TorusGeometry(L.rCuffBot * 0.99, L.rBead, lodSeg(10, 6), lodSeg(22, 12));
    beadGeo.rotateX(Math.PI * 0.5);
    beadGeo.scale(1.14, 1.0, 0.84);

    const palmGeo = makeRoundedBox(L.palmW, L.palmH, L.palmD, 0.036 * S, 3, 2.35, 1.12);
    const gripPadGeo = makeRoundedBox(L.palmW * 0.72, L.palmH * 0.62, 0.022 * S, 0.010 * S, 2, 2.4, 1.06);
    const dorsalRibGeo = makeRoundedBox(L.palmW * 0.68, 0.020 * S, 0.022 * S, 0.008 * S, 2, 2.4);

    function buildSingleGlove(side) {
        const isLeft = side === 'l';
        // Viewer's left (-X) is anatomical left hand (palm facing +Z, thumb toward +X center)
        // Viewer's right (+X) is anatomical right hand (palm facing +Z, thumb toward -X center)
        const posSgn = isLeft ? -1 : 1;
        const innerSgn = isLeft ? 1 : -1;
        const tag = isLeft ? 'l' : 'r';

        const pegX = posSgn * L.gloveSpacingX;
        const pegZ = isLeft ? 0.012 * S : -0.016 * S;
        const pegY = L.baseClearY - 0.014 * S;

        const pegMesh = makeMesh(`drying_peg_${tag}`, pegGeo, matMetal);
        pegMesh.position.set(pegX, pegY, pegZ);
        animGroup.add(pegMesh);

        const collarGeo = makeLatheProfile([
            [0, 0], [L.rPeg * 2.5, 0], [L.rPeg * 2.3, 0.016 * S], [L.rPeg * 1.4, 0.022 * S], [0, 0.022 * S]
        ], lodSeg(14, 8));
        const pegCollar = makeMesh(`peg_collar_${tag}`, collarGeo, matPlinth);
        pegCollar.position.set(pegX, L.baseClearY - 0.006 * S, pegZ);
        animGroup.add(pegCollar);

        const glovePivot = markNamedPart(mountPivotAtLocal(`glove_${tag}_pivot`, animGroup, [pegX, L.baseClearY + cuffStartY, pegZ], {
            role: 'product_hero',
            order: 'YXZ',
            axes: ['x', 'y', 'z'],
            limitsDeg: { x: [-12, 12], y: [-25, 25], z: [-15, 15] },
            idleMotion: { swayAmpDeg: 1.8, swayHz: 0.55 }
        }));

        const poseRot = isLeft ? [0.04, 0.16, 0.07] : [-0.03, -0.22, -0.09];
        const posePos = isLeft ? [0, 0.018 * S, 0] : [0, 0, 0];
        const gloveHost = makeOffsetGroup(glovePivot, `glove_${tag}_offset`, { rot: poseRot, pos: posePos });

        // 1. Rolled cuff bead + double-walled bellows gauntlet + flocked cotton inner liner
        const bead = makeMesh(`glove_${tag}_cuff_bead`, beadGeo, matRubber);
        bead.position.set(0, L.rBead * 0.45, 0);
        gloveHost.add(bead);

        const gauntlet = markNamedPart(makeMesh(`glove_${tag}_gauntlet`, gauntletGeo, matRubber));
        gloveHost.add(gauntlet);

        const liner = makeMesh(`glove_${tag}_cuff_liner`, linerGeo, matLiner);
        gloveHost.add(liner);

        // 2. Ergonomic palm + textured front grip pad + rear knuckle flex ribs
        const palmY = L.cuffH + L.palmH * 0.40;
        const palm = markNamedPart(makeMesh(`glove_${tag}_palm`, palmGeo, matRubber));
        palm.position.set(0, palmY, 0);
        gloveHost.add(palm);

        const gripPad = makeMesh(`glove_${tag}_grip_pad`, gripPadGeo, matGrip);
        gripPad.position.set(0, palmY + 0.008 * S, L.palmD * 0.46);
        gloveHost.add(gripPad);

        for (const [idx, dy] of [-0.036, 0.032].entries()) {
            const dRib = makeMesh(`glove_${tag}_dorsal_rib_${idx + 1}`, dorsalRibGeo, matGrip);
            dRib.position.set(0, palmY + dy * S, -L.palmD * 0.44);
            gloveHost.add(dRib);
        }

        // 3. Sculpted 4 fingers (index -> pinky) + opposable thumb via smooth curved makeTaperedTube
        const knuckleBaseY = palmY + L.palmH * 0.36;
        const fingerSpecs = [
            { id: 'index',  xOff: innerSgn * 0.072, len: 0.215, rBase: 0.025, rTip: 0.018, splayX: innerSgn * 0.018, curlZ: 0.042 },
            { id: 'middle', xOff: innerSgn * 0.024, len: 0.242, rBase: 0.026, rTip: 0.018, splayX: innerSgn * 0.004, curlZ: 0.052 },
            { id: 'ring',   xOff: -innerSgn * 0.025, len: 0.222, rBase: 0.024, rTip: 0.017, splayX: -innerSgn * 0.010, curlZ: 0.048 },
            { id: 'pinky',  xOff: -innerSgn * 0.071, len: 0.172, rBase: 0.021, rTip: 0.015, splayX: -innerSgn * 0.026, curlZ: 0.038 }
        ];

        for (const f of fingerSpecs) {
            const pts = [
                [f.xOff * S, knuckleBaseY - 0.022 * S, 0],
                [(f.xOff + f.splayX * 0.35) * S, knuckleBaseY + f.len * 0.36 * S, f.curlZ * 0.25 * S],
                [(f.xOff + f.splayX * 0.75) * S, knuckleBaseY + f.len * 0.72 * S, f.curlZ * 0.72 * S],
                [(f.xOff + f.splayX) * S, knuckleBaseY + f.len * S, f.curlZ * S]
            ];
            const radii = [f.rBase * S, f.rBase * 0.94 * S, f.rTip * 1.06 * S, f.rTip * S];
            const fGeo = makeTaperedTube(pts, radii, lodSeg(10, 6), lodSeg(10, 6), { capEnds: true });
            gloveHost.add(makeMesh(`glove_${tag}_${f.id}`, fGeo, matRubber));

            // Tactile fingertip grip pad on the front (+Z) of each fingertip
            const tipPad = makeMesh(
                `glove_${tag}_${f.id}_pad`,
                makeRoundedBox(f.rTip * 1.45 * S, f.rTip * 2.1 * S, f.rTip * 0.85 * S, f.rTip * 0.38 * S, 2, 2.3),
                matGrip
            );
            tipPad.position.set(
                (f.xOff + f.splayX * 0.92) * S,
                knuckleBaseY + f.len * 0.88 * S,
                (f.curlZ * 0.90 + f.rTip * 0.65) * S
            );
            tipPad.rotation.x = 0.22;
            gloveHost.add(tipPad);
        }

        // Opposable thumb emerging from inner palm web
        const thumbBaseY = palmY - L.palmH * 0.08;
        const thumbPts = [
            [innerSgn * (L.palmW * 0.36), thumbBaseY, 0.008 * S],
            [innerSgn * (L.palmW * 0.56), thumbBaseY + 0.055 * S, 0.026 * S],
            [innerSgn * (L.palmW * 0.68), thumbBaseY + 0.118 * S, 0.044 * S],
            [innerSgn * (L.palmW * 0.66), thumbBaseY + 0.168 * S, 0.056 * S]
        ];
        const thumbGeo = makeTaperedTube(
            thumbPts,
            [0.030 * S, 0.027 * S, 0.023 * S, 0.019 * S],
            lodSeg(10, 6),
            lodSeg(10, 6),
            { capEnds: true }
        );
        gloveHost.add(makeMesh(`glove_${tag}_thumb`, thumbGeo, matRubber));

        // 4. Optional brushed-steel utility hanger clip clamped onto outer cuff bead
        if (hasHangerClip) {
            const clipX = -innerSgn * (L.rCuffBot * 1.12);
            const clipJawGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.052 * S, 0.026 * S, 0.005 * S, 2, 2.5));
            const jawOuter = makeMesh(`cuff_clip_outer_${tag}`, clipJawGeo, matMetal);
            jawOuter.position.set(clipX - innerSgn * 0.010 * S, 0.022 * S, 0);
            const jawInner = makeMesh(`cuff_clip_inner_${tag}`, clipJawGeo, matMetal);
            jawInner.position.set(clipX + innerSgn * 0.009 * S, 0.022 * S, 0);
            clipJawGeo.dispose();

            const loopGeo = new THREE.TorusGeometry(0.022 * S, 0.005 * S, 6, 14);
            const hangLoop = makeMesh(`cuff_clip_loop_${tag}`, loopGeo, matMetal);
            hangLoop.position.set(clipX - innerSgn * 0.004 * S, -0.014 * S, 0);
            hangLoop.rotation.y = Math.PI * 0.5;
            loopGeo.dispose();

            gloveHost.add(jawOuter, jawInner, hangLoop);
        }
    }

    buildSingleGlove('l');
    buildSingleGlove('r');

    pegGeo.dispose();
    gauntletGeo.dispose();
    linerGeo.dispose();
    beadGeo.dispose();
    palmGeo.dispose();
    gripPadGeo.dispose();
    dorsalRibGeo.dispose();

    const topApproxY = L.baseClearY + cuffStartY + L.cuffH + L.palmH + 0.26 * S;
    addSocket('label_anchor', animGroup, [0, topApproxY + 0.12 * S, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addAutoCollider(animGroup, { name: 'col_rubber_gloves_main', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'auto-bottom',
        rigMetrics: {}
    });
}