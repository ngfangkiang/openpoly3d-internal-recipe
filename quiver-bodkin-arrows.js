// Asset: quiver_bodkin_arrows | Pack: wearables_accessory_pack | OpenPoly3D V1.0 Recipe
// Archetype: wearable_accessory (ammo_quiver) | Rig: hinge_mechanism | Pivot: attach-point
// Features: Conformed cross-chest baldric, canted hollow leather quiver, quick-draw bodkin arrows, hinged pouch

export const meta = {
    id: 'quiver_bodkin_arrows',
    name: 'Quiver of Bodkin Arrows',
    pack: 'wearables_accessory_pack',
    archetype: 'wearable_accessory',
    rigClass: 'hinge_mechanism',
    pivot: 'attach-point',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.36, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_back', 'ammo_container', 'draw_arrow'],
    sceneTags: ['quiver', 'arrows', 'bodkin', 'archer', 'ranger', 'medieval', 'wearable', 'back_mount'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 35, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'ranger_leather', options: ['ranger_leather', 'royal_yeoman', 'shadow_assassin'] },
        strapMode: { type: 'select', group: 'structure', default: 'worn', options: ['worn', 'tucked'] },
        arrowCount: { type: 'number', group: 'structure', default: 7, min: 3, max: 9, step: 2 },
        hasSidePouch: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.25 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Ranger War Quiver', values: { colorway: 'ranger_leather', strapMode: 'worn', arrowCount: 7, hasSidePouch: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Scout Tucked Quiver', values: { colorway: 'ranger_leather', strapMode: 'tucked', arrowCount: 3, hasSidePouch: false, openAmount: 0.0, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Yeoman Full Quiver', values: { colorway: 'royal_yeoman', strapMode: 'worn', arrowCount: 9, hasSidePouch: true, openAmount: 0.5, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Night Assassin Draw', values: { colorway: 'shadow_assassin', strapMode: 'worn', arrowCount: 5, hasSidePouch: true, openAmount: 1.0, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Yeoman Belt-Ready', values: { colorway: 'royal_yeoman', strapMode: 'tucked', arrowCount: 5, hasSidePouch: true, openAmount: 0.25, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['longbow_yew_ranger', 'bodkin_arrow_single', 'ranger_hood_cloak', 'archery_bracer_leather'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, strictLayout,
        makeGroup, makeOffsetGroup, mountPivotAtLocal,
        makeMat, makeMesh, makeStrutBetween,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeDiamondBlade,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        inferEquipmentRoleProfile, evalWearableClearance, makeTorsoConformedStrap,
        registerStyleUpdater, markNamedPart, addSocket, addCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['ranger_leather', 'royal_yeoman', 'shadow_assassin'], 'ranger_leather');
    const strapMode = pick(options.strapMode, ['worn', 'tucked'], 'worn');
    const arrowCount = clampInt(options.arrowCount, 3, 9, 7);
    const hasSidePouch = options.hasSidePouch !== undefined ? Boolean(options.hasSidePouch) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, strapMode, arrowCount, hasSidePouch, openAmount, nightMode, scale: S });

    const PALETTES = {
        ranger_leather: {
            leather: '#7C4D2B', trim: '#4F2F1A', brass: '#D4A24C', steel: '#B8C4D0',
            wood: '#A6784B', vaneMain: '#3B8C5A', vaneCock: '#FFF6E5', rune: '#FF9E2C'
        },
        royal_yeoman: {
            leather: '#5A3A22', trim: '#2F4878', brass: '#E0B254', steel: '#C8D4E0',
            wood: '#9C6B3F', vaneMain: '#C93B4B', vaneCock: '#FFF6E5', rune: '#00E5FF'
        },
        shadow_assassin: {
            leather: '#343942', trim: '#22262D', brass: '#9E8550', steel: '#7A8694',
            wood: '#6E4726', vaneMain: '#4E3A5E', vaneCock: '#FF3B6B', rune: '#FF3B6B'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.ranger_leather;

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const clr = evalWearableClearance('ammo_quiver', {
        pauldronsTier: roleProfile.recommendedPauldronsTier,
        buildWidth: roleProfile.hostBuildWidth,
        fitClearance: 1.0
    });

    const L = strictLayout({
        S,
        padW: 0.145 * S,
        padH: 0.34 * S,
        padThick: 0.024 * S,
        swayY: 0.04 * S,
        swayZ: Math.max(0.038 * S, (clr.backClearZ || 0.035) * S),
        quiverH: 0.56 * S,
        rBase: 0.052 * S,
        rWaist: 0.060 * S,
        rMouth: 0.076 * S,
        rCollar: 0.084 * S,
        rShaft: 0.0068 * S,
        rRivet: 0.0075 * S,
        arrowVisibleH: 0.25 * S,
        arrowEmbedH: 0.18 * S,
        pouchW: 0.095 * S,
        pouchH: 0.125 * S,
        pouchD: 0.052 * S
    });

    const matLeather = makeMat('mat_quiver_leather', 'primary_surface', {
        color: pal.leather, roughness: 0.74, metalness: 0.04, microKind: 'leather', weathering: 'subtle'
    });
    const matTrim = makeMat('mat_strap_leather', 'secondary_trim', {
        color: pal.trim, roughness: 0.68, metalness: 0.04, microKind: 'leather'
    });
    const matBrass = makeMat('mat_brass_hardware', 'metal_hardware', {
        color: pal.brass, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.90
    });
    const matSteel = makeMat('mat_bodkin_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
    });
    const matWood = makeMat('mat_arrow_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.72, metalness: 0.02, microKind: 'wood'
    });
    const matVaneMain = makeMat('mat_fletching_main', 'cloth_accent', {
        color: pal.vaneMain, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matVaneCock = makeMat('mat_fletching_cock', 'cloth_accent', {
        color: pal.vaneCock, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matGlass = makeMat('mat_vial_glass', 'glass_clear', {
        color: '#AEE3F8', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.44, depthWrite: false
    });
    const matRune = makeMat('mat_rune_emissive', 'emissive_core', {
        color: pal.rune, roughness: 0.14, metalness: 0.10,
        emissive: pal.rune, emissiveIntensity: nightMode ? 1.35 : 0.18,
        dayEmissive: pal.rune, dayEmissiveIntensity: 0.18,
        nightEmissive: pal.rune, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });

    const matCrestDecal = makeCanvasDecal('mat_quiver_crest_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = '#E6C27A';
        ctx.lineWidth = w * 0.04;
        ctx.beginPath();
        ctx.moveTo(w * 0.5, h * 0.10);
        ctx.lineTo(w * 0.84, h * 0.30);
        ctx.lineTo(w * 0.76, h * 0.72);
        ctx.lineTo(w * 0.5, h * 0.90);
        ctx.lineTo(w * 0.24, h * 0.72);
        ctx.lineTo(w * 0.16, h * 0.30);
        ctx.closePath();
        ctx.stroke();

        ctx.fillStyle = 'rgba(42, 24, 14, 0.55)';
        ctx.fill();

        ctx.strokeStyle = '#FFF0C8';
        ctx.lineWidth = w * 0.032;
        ctx.beginPath();
        ctx.moveTo(w * 0.5, h * 0.22);
        ctx.lineTo(w * 0.5, h * 0.78);
        ctx.stroke();

        ctx.fillStyle = '#E6C27A';
        ctx.beginPath();
        ctx.moveTo(w * 0.5, h * 0.16);
        ctx.lineTo(w * 0.59, h * 0.34);
        ctx.lineTo(w * 0.5, h * 0.30);
        ctx.lineTo(w * 0.41, h * 0.34);
        ctx.closePath();
        ctx.fill();

        ctx.beginPath();
        ctx.moveTo(w * 0.34, h * 0.68);
        ctx.lineTo(w * 0.5, h * 0.58);
        ctx.lineTo(w * 0.66, h * 0.68);
        ctx.stroke();
    }, { size: 512, roughness: 0.45, metalness: 0.25, alphaTest: 0.2 });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.ranger_leather;
        if (matByName.mat_quiver_leather) matByName.mat_quiver_leather.color.set(p.leather);
        if (matByName.mat_strap_leather) matByName.mat_strap_leather.color.set(p.trim);
        if (matByName.mat_brass_hardware) matByName.mat_brass_hardware.color.set(p.brass);
        if (matByName.mat_bodkin_steel) matByName.mat_bodkin_steel.color.set(p.steel);
        if (matByName.mat_arrow_wood) matByName.mat_arrow_wood.color.set(p.wood);
        if (matByName.mat_fletching_main) matByName.mat_fletching_main.color.set(p.vaneMain);
        if (matByName.mat_fletching_cock) matByName.mat_fletching_cock.color.set(p.vaneCock);
        if (matByName.mat_rune_emissive) {
            matByName.mat_rune_emissive.color.set(p.rune);
            setDayEmissive(matByName.mat_rune_emissive, p.rune, 0.18);
            setNightEmissive(matByName.mat_rune_emissive, p.rune, 1.35);
        }
    });

    // ---- 1. Back-Mount Harness Pad & Conformed Baldric Straps (animGroup) ----
    const mountPad = markNamedPart(makeMesh(
        'harness_back_pad',
        makeRoundedBox(L.padW, L.padH, L.padThick, 0.008 * S, 2, 2.4),
        matTrim
    ));
    mountPad.position.set(0, L.swayY, L.padThick * 0.5);
    animGroup.add(mountPad);

    for (const [idx, cy] of [L.swayY + 0.115 * S, L.swayY - 0.115 * S].entries()) {
        const clasp = makeMesh(`harness_clasp_${idx}`, makeRoundedBox(0.056 * S, 0.036 * S, 0.024 * S, 0.007 * S, 2, 2.3), matBrass);
        clasp.position.set(0, cy, L.padThick + 0.004 * S);
        animGroup.add(clasp);

        for (const sx of [-0.042 * S, 0.042 * S]) {
            const riv = makeMesh(`harness_rivet_${idx}_${sx > 0 ? 'l' : 'r'}`, new THREE.CylinderGeometry(L.rRivet, L.rRivet, 0.012 * S, 8), matBrass);
            riv.rotation.x = Math.PI * 0.5;
            riv.position.set(sx, cy, L.padThick + 0.002 * S);
            animGroup.add(riv);
        }
    }

    if (strapMode === 'worn') {
        const strapEnv = {
            torsoHalfW: (clr.torsoHalfW || 0.21) * S,
            torsoDepth: (clr.torsoDepth || 0.22) * S,
            shoulderBridgeY: (clr.shoulderBridgeY || 0.25) * S,
            strapClearance: (clr.strapClearance || 0.018) * S
        };
        const baldricStart = [-0.04 * S, L.swayY + 0.13 * S, L.padThick * 0.7];
        const baldricEnd = [0.05 * S, L.swayY - 0.14 * S, L.padThick * 0.7];
        const baldricGeo = makeTorsoConformedStrap(strapEnv, baldricStart, baldricEnd, {
            mode: 'cross_chest',
            strapWidth: 0.044 * S,
            strapThick: 0.011 * S,
            clearance: 0.016 * S,
            inBackMountSpace: true,
            zeroOrigin: false
        });
        const baldricMesh = markNamedPart(makeMesh('harness_baldric_strap', baldricGeo, matTrim));
        animGroup.add(baldricMesh);

        const chestBuckle = makeMesh('harness_chest_buckle', makeRecessedPanel(0.058 * S, 0.052 * S, 0.016 * S, 0.010 * S, 0.007 * S, 0.004 * S, { upAxis: '-z' }), matBrass);
        chestBuckle.position.set(0.015 * S, L.swayY + 0.01 * S, -(strapEnv.torsoDepth + 0.022 * S));
        animGroup.add(chestBuckle);

        const buckleTongue = makeMesh('harness_buckle_tongue', makeRoundedBox(0.042 * S, 0.010 * S, 0.010 * S, 0.003 * S, 2, 2.2), matBrass);
        buckleTongue.position.set(0.015 * S, L.swayY + 0.01 * S, -(strapEnv.torsoDepth + 0.026 * S));
        animGroup.add(buckleTongue);
    }

    // ---- 2. Articulated Sway Pivot & Diagonal Quiver Body ----
    const packSwayPivot = markNamedPart(mountPivotAtLocal('pack_sway_pivot', animGroup, [0, L.swayY, L.swayZ], {
        role: 'pack_sway', kind: 'rigid_pivot', order: 'XYZ',
        axes: ['x', 'z'], limitsDeg: { x: [-4, 14], z: [-5, 5] }
    }));

    const quiverCantOffset = makeOffsetGroup(packSwayPivot, 'quiver_cant_offset', {
        rot: [0.05, 0, -0.34],
        pos: [0.012 * S, -0.02 * S, L.rWaist + 0.018 * S]
    });

    // Watertight double-walled hollow leather quiver cylinder (outer wall -> rolled lip -> inner cavity)
    const halfH = L.quiverH * 0.5;
    const quiverProfile = [
        [0, -halfH],
        [L.rBase * 0.92, -halfH],
        [L.rBase, -halfH + 0.02 * S],
        [L.rWaist * 0.96, -halfH * 0.25],
        [L.rWaist * 1.03, halfH * 0.25],
        [L.rMouth * 0.98, halfH - 0.04 * S],
        [L.rMouth * 1.04, halfH - 0.012 * S],
        [L.rMouth * 1.01, halfH],
        [L.rMouth * 0.85, halfH],
        [L.rMouth * 0.78, halfH - 0.03 * S],
        [L.rWaist * 0.74, halfH - 0.16 * S],
        [0, halfH - 0.16 * S]
    ];
    const quiverBody = markNamedPart(makeMesh('quiver_body', makeLatheProfile(quiverProfile, 22, [1.0, 1.0, 0.88]), matLeather));
    quiverCantOffset.add(quiverBody);

    // Heraldic embossed archer crest decal on outer +Z face
    mountSurfaceDecal('quiver_crest_decal', quiverBody, matCrestDecal, [0.088 * S, 0.115 * S], {
        face: '+z', surfaceOffset: 0.0045, offsetUV: [0, 0.03 * S], conformToSurface: 'auto', parent: quiverCantOffset
    });

    // Reinforced leather/brass bottom boot cap & finial
    const baseCapProfile = [
        [0, -halfH - 0.022 * S],
        [L.rBase * 0.36, -halfH - 0.018 * S],
        [L.rBase * 0.98, -halfH - 0.004 * S],
        [L.rBase * 1.09, -halfH + 0.025 * S],
        [L.rBase * 1.11, -halfH + 0.075 * S],
        [L.rBase * 0.98, -halfH + 0.082 * S],
        [0, -halfH + 0.082 * S]
    ];
    const baseCap = markNamedPart(makeMesh('quiver_base_cup', makeLatheProfile(baseCapProfile, 18, [1.0, 1.0, 0.88]), matTrim));
    quiverCantOffset.add(baseCap);

    const baseFinial = makeMesh('quiver_base_finial', makeLatheProfile([
        [0, -halfH - 0.044 * S],
        [0.018 * S, -halfH - 0.028 * S],
        [0.024 * S, -halfH - 0.016 * S],
        [0, -halfH - 0.014 * S]
    ], 12), matBrass);
    quiverCantOffset.add(baseFinial);

    // Flared top reinforced leather collar + brass trim lip
    const collarProfile = [
        [0, halfH - 0.068 * S],
        [L.rMouth * 1.02, halfH - 0.068 * S],
        [L.rCollar, halfH - 0.042 * S],
        [L.rCollar * 1.03, halfH - 0.010 * S],
        [L.rMouth * 0.94, halfH + 0.004 * S],
        [L.rMouth * 0.86, halfH - 0.008 * S],
        [0, halfH - 0.010 * S]
    ];
    const mouthCollar = markNamedPart(makeMesh('quiver_mouth_collar', makeLatheProfile(collarProfile, 22, [1.0, 1.0, 0.88]), matTrim));
    quiverCantOffset.add(mouthCollar);

    // 3 sculpted reinforcing bands + chunky rivets + subtle rune accent ring
    const bandSpecs = [
        { name: 'quiver_band_bot', y: -halfH + 0.11 * S, r: L.rWaist * 1.06, h: 0.030 * S },
        { name: 'quiver_band_mid', y: 0.01 * S, r: L.rWaist * 1.10, h: 0.034 * S },
        { name: 'quiver_band_top', y: halfH - 0.088 * S, r: L.rMouth * 1.07, h: 0.028 * S }
    ];
    for (const [bIdx, b] of bandSpecs.entries()) {
        const bandGeo = makeLatheProfile([
            [0, b.y - b.h * 0.5],
            [b.r, b.y - b.h * 0.5],
            [b.r + 0.005 * S, b.y],
            [b.r, b.y + b.h * 0.5],
            [0, b.y + b.h * 0.5]
        ], 20, [1.0, 1.0, 0.88]);
        quiverCantOffset.add(makeMesh(b.name, bandGeo, matBrass));

        for (let ri = 0; ri < 6; ri++) {
            const ang = (ri / 6) * Math.PI * 2 + 0.25;
            const riv = makeMesh(`quiver_band_rivet_${bIdx}_${ri}`, new THREE.SphereGeometry(L.rRivet * 0.88, 8, 6), matBrass);
            riv.position.set(Math.cos(ang) * (b.r + 0.005 * S), b.y, Math.sin(ang) * (b.r + 0.005 * S) * 0.88);
            quiverCantOffset.add(riv);
        }
    }

    // Glowing rune inlay medallion on top band (<= 10% accent rule, night-readable)
    const runeMedallion = makeMesh('quiver_rune_medallion', makeRoundedBox(0.024 * S, 0.024 * S, 0.010 * S, 0.005 * S, 2, 2.2), matRune, false);
    runeMedallion.rotation.z = Math.PI * 0.25;
    runeMedallion.position.set(0, halfH - 0.088 * S, (L.rMouth * 1.07) * 0.88 + 0.006 * S);
    quiverCantOffset.add(runeMedallion);

    // Back spine seam & mechanical bridge straps connecting canted quiver into back mount clasps
    const spineSeam = makeMesh('quiver_back_seam', makeRoundedBox(0.022 * S, L.quiverH * 0.82, 0.016 * S, 0.005 * S, 2, 2.3), matTrim);
    spineSeam.position.set(0, -0.01 * S, -(L.rWaist * 0.88) - 0.004 * S);
    quiverCantOffset.add(spineSeam);

    makeStrutBetween('quiver_bridge_top', [0, 0.11 * S, -0.01 * S], [0.02 * S, 0.11 * S, -L.rWaist - 0.032 * S], [0.014 * S, 0.014 * S], matTrim, { embed: 0.014 * S, radialSeg: 8, parent: quiverCantOffset });
    makeStrutBetween('quiver_bridge_bot', [0, -0.11 * S, -0.01 * S], [-0.03 * S, -0.11 * S, -L.rWaist - 0.032 * S], [0.014 * S, 0.014 * S], matTrim, { embed: 0.014 * S, radialSeg: 8, parent: quiverCantOffset });

    // ---- 3. External Quick-Draw Bodkin Arrow Holsters (Showcasing Faceted Steel Bodkin Heads) ----
    const vanePts2D = [
        [0, 0],
        [0.003 * S, 0.024 * S],
        [0.019 * S, 0.032 * S],
        [0.022 * S, 0.088 * S],
        [0.014 * S, 0.105 * S],
        [0.004 * S, 0.098 * S],
        [0, 0.084 * S]
    ];
    const sharedVaneGeo = makeBeveledExtrude(vanePts2D, 0.0035 * S, 0.0012 * S, { bevelSegments: 1 });
    const sharedBodkinGeo = bakeConvexEdgeHighlight(makeDiamondBlade(0.092 * S, 0.012 * S, 0.016 * S, 0.014 * S, 0.24), 0.14);

    for (let q = 0; q < 2; q++) {
        const ang = q === 0 ? -0.45 : -0.82;
        const rLoop = L.rWaist * 1.12;
        const lx = Math.cos(ang) * rLoop;
        const lz = Math.sin(ang) * rLoop * 0.88 + 0.052 * S;
        const qGrp = makeGroup(`quickdraw_bodkin_${q}`);
        qGrp.position.set(lx, 0.02 * S + q * 0.03 * S, lz);
        qGrp.rotation.set(0.04, 0, -0.06 * q);
        quiverCantOffset.add(qGrp);

        // Leather & brass retention loops
        for (const ly of [-0.10 * S, 0.09 * S]) {
            const loop = makeMesh(`quickdraw_loop_${q}_${ly > 0 ? 'top' : 'bot'}`, makeRoundedBox(0.028 * S, 0.022 * S, 0.028 * S, 0.006 * S, 2, 2.3), matTrim);
            loop.position.set(0, ly, -0.004 * S);
            qGrp.add(loop);
        }

        // Ash wood shaft
        const qShaftLen = 0.42 * S;
        const qShaft = makeMesh(`quickdraw_shaft_${q}`, new THREE.CylinderGeometry(L.rShaft, L.rShaft * 0.94, qShaftLen, 8), matWood);
        qShaft.position.set(0, 0.02 * S, 0);
        qGrp.add(qShaft);

        // Socketed brass ferrule bridging shaft to bodkin head
        const ferruleY = 0.02 * S + qShaftLen * 0.5;
        const ferrule = makeMesh(`quickdraw_ferrule_${q}`, makeLatheProfile([
            [0, -0.018 * S],
            [L.rShaft * 1.18, -0.018 * S],
            [L.rShaft * 1.48, 0.012 * S],
            [L.rShaft * 1.15, 0.028 * S],
            [0, 0.028 * S]
        ], 10), matBrass);
        ferrule.position.set(0, ferruleY, 0);
        qGrp.add(ferrule);

        // Iconic 4-sided armor-piercing steel bodkin warhead pointing UP for immediate visual readability
        const bodkinHead = markNamedPart(makeMesh(`quickdraw_bodkin_head_${q}`, sharedBodkinGeo, matSteel));
        bodkinHead.position.set(0, ferruleY + 0.020 * S, 0);
        qGrp.add(bodkinHead);

        // Lower sinew grip wrap
        const wrap = makeMesh(`quickdraw_wrap_${q}`, makeTaperedTube([
            [0, -0.15 * S, 0], [0, -0.11 * S, 0]
        ], [L.rShaft * 1.25, L.rShaft * 1.22], 6, 8), matTrim);
        qGrp.add(wrap);
    }

    // ---- 4. Asymmetric Side Utility Pouch, Alchemical Oil Vial & Hinged Flap ----
    if (hasSidePouch) {
        const pouchX = -(L.rWaist + L.pouchW * 0.34);
        const pouchY = -0.08 * S;
        const pouchZ = 0.022 * S;

        const pouchBody = markNamedPart(makeMesh(
            'side_pouch_body',
            makeRecessedPanel(L.pouchW, L.pouchH, L.pouchD, 0.012 * S, 0.022 * S, 0.008 * S, { upAxis: '+y' }),
            matTrim
        ));
        pouchBody.position.set(pouchX, pouchY, pouchZ);
        pouchBody.rotation.y = -0.35;
        quiverCantOffset.add(pouchBody);

        // Inner alchemical arrow-oil vial seated inside pouch recess
        const vialOuter = makeMesh('pouch_oil_vial_glass', makeLatheProfile([
            [0, 0], [0.016 * S, 0], [0.018 * S, 0.042 * S], [0.009 * S, 0.056 * S], [0.012 * S, 0.068 * S], [0, 0.068 * S]
        ], 12), matGlass, false);
        vialOuter.position.set(pouchX - 0.012 * S, pouchY + 0.018 * S, pouchZ + 0.004 * S);
        quiverCantOffset.add(vialOuter);

        const vialCore = makeMesh('pouch_oil_vial_core', makeLatheProfile([
            [0, 0.005 * S], [0.012 * S, 0.005 * S], [0.013 * S, 0.036 * S], [0, 0.038 * S]
        ], 10), matRune, false);
        vialCore.position.copy(vialOuter.position);
        quiverCantOffset.add(vialCore);

        // Hinged pouch lid pivot (upper-rear rim, -X opens upward)
        const flapPivot = markNamedPart(mountPivotAtLocal(
            'flap_lid_pivot',
            quiverCantOffset,
            [pouchX + 0.010 * S, pouchY + L.pouchH * 0.5 + 0.004 * S, pouchZ - L.pouchD * 0.34],
            { role: 'pouch_flap', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-110, 0] }, defaultOpenRatio: openAmount }
        ));
        const flapOffset = makeOffsetGroup(flapPivot, 'flap_lid_offset', { rot: [-openAmount * 1.48, -0.35, 0] });

        const flapMesh = markNamedPart(makeMesh(
            'side_pouch_flap',
            makeRoundedBox(L.pouchW * 1.06, 0.018 * S, L.pouchD * 1.12, 0.006 * S, 2, 2.4),
            matLeather
        ));
        flapMesh.position.set(0, 0.004 * S, L.pouchD * 0.44);
        flapOffset.add(flapMesh);

        const flapBuckle = makeMesh('side_pouch_buckle', makeRoundedBox(0.026 * S, 0.028 * S, 0.012 * S, 0.004 * S, 2, 2.2), matBrass);
        flapBuckle.position.set(0, -0.012 * S, L.pouchD * 0.96);
        flapOffset.add(flapBuckle);
    }

    // Asymmetric leather tassel charm on opposite lower rim
    const tasselCord = makeMesh('quiver_tassel_cord', makeTaperedTube([
        [L.rBase * 0.95, -halfH + 0.09 * S, 0.01 * S],
        [L.rBase * 1.22, -halfH + 0.02 * S, 0.025 * S],
        [L.rBase * 1.18, -halfH - 0.055 * S, 0.028 * S]
    ], [0.006 * S, 0.005 * S, 0.013 * S], 8, 8), matTrim);
    quiverCantOffset.add(tasselCord);

    const tasselBead = makeMesh('quiver_tassel_bead', new THREE.SphereGeometry(0.012 * S, 8, 6), matBrass);
    tasselBead.position.set(L.rBase * 1.16, -halfH - 0.008 * S, 0.024 * S);
    quiverCantOffset.add(tasselBead);

    // ---- 5. Articulated Arrow Bundle Pivot (Helical-Fletched Bodkin Arrows) ----
    const arrowBundlePivot = markNamedPart(mountPivotAtLocal(
        'arrow_bundle_pivot',
        quiverCantOffset,
        [0, halfH - 0.14 * S, 0],
        { role: 'arrow_bundle', kind: 'rigid_pivot', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-8, 8], z: [-8, 8] } }
    ));

    for (let i = 0; i < arrowCount; i++) {
        const isLead = i === 0;
        const ringR = isLead ? 0 : (i <= 6 ? L.rMouth * 0.44 : L.rMouth * 0.24);
        const theta = isLead ? 0 : ((i - 1) / Math.max(1, arrowCount - 1)) * Math.PI * 2 + 0.35;
        const ax = Math.cos(theta) * ringR;
        const az = Math.sin(theta) * ringR * 0.85;
        const heightJitter = isLead ? (0.045 * S + openAmount * 0.085 * S) : ((rand() - 0.5) * 0.045 * S);
        const tiltX = isLead ? 0.02 : (Math.sin(theta) * 0.07 + (rand() - 0.5) * 0.04);
        const tiltZ = isLead ? -0.02 : (-Math.cos(theta) * 0.07 + (rand() - 0.5) * 0.04);

        const arrowGrp = makeGroup(`bodkin_arrow_${i}`);
        arrowGrp.position.set(ax, heightJitter, az);
        arrowGrp.rotation.set(tiltX, rand() * Math.PI * 2, tiltZ);
        arrowBundlePivot.add(arrowGrp);

        const shaftLen = L.arrowEmbedH + L.arrowVisibleH;
        const shaft = makeMesh(`arrow_shaft_${i}`, new THREE.CylinderGeometry(L.rShaft, L.rShaft * 0.92, shaftLen, 7), matWood);
        shaft.position.set(0, shaftLen * 0.5 - 0.02 * S, 0);
        arrowGrp.add(shaft);

        const topY = shaftLen - 0.02 * S;
        const nockCollar = makeMesh(`arrow_nock_${i}`, makeLatheProfile([
            [0, topY - 0.014 * S],
            [L.rShaft * 1.28, topY - 0.012 * S],
            [L.rShaft * 1.15, topY + 0.010 * S],
            [L.rShaft * 0.55, topY + 0.014 * S],
            [0, topY + 0.008 * S]
        ], 8), matBrass);
        arrowGrp.add(nockCollar);

        // 3 helical-canted notched feather vanes (1 contrasting cock feather + 2 main feathers)
        for (let v = 0; v < 3; v++) {
            const vAng = (v / 3) * Math.PI * 2;
            const vane = makeMesh(`arrow_vane_${i}_${v}`, sharedVaneGeo, v === 0 ? matVaneCock : matVaneMain);
            vane.position.set(0, topY - 0.125 * S, 0);
            vane.rotation.order = 'YXZ';
            vane.rotation.set(0.08, vAng, 0);
            arrowGrp.add(vane);
        }
    }

    // ---- 6. Sockets & Analytical Colliders ----
    addSocket('attach_root', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'ammo_quiver' });
    addSocket('arrow_draw', quiverCantOffset, [0, halfH + 0.14 * S, 0], [0, 0, 0], { accepts: ['projectile'] });

    addCollider({
        name: 'col_harness_pad', type: 'box', parentNode: animGroup,
        center: [0, L.swayY, L.padThick * 0.5], halfExtents: [L.padW * 0.5, L.padH * 0.5, L.padThick * 0.6], layer: 'equipment'
    });
    addCollider({
        name: 'col_quiver_body', type: 'capsule', parentNode: quiverCantOffset,
        center: [0, 0, 0], radius: L.rCollar * 1.05, height: L.quiverH, axis: 'y', layer: 'equipment'
    });
    addCollider({
        name: 'col_arrow_fletching', type: 'capsule', parentNode: arrowBundlePivot,
        center: [0, L.arrowVisibleH * 0.65, 0], radius: L.rCollar * 1.15, height: L.arrowVisibleH * 1.1, axis: 'y', layer: 'equipment'
    });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'locked',
        rigMetrics: {}
    });
}