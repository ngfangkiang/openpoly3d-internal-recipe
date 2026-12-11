// Asset: ranger_quiver | Pack: wearables_accessory_pack | OpenPoly3D V1.0 Recipe
// Back-mounted articulated ranger arrow quiver with torso-conformed cross-chest strap, micro-tilted arrow bundle, and hinged side pouch.

export const meta = {
    id: 'ranger_quiver',
    name: 'Ranger Arrow Quiver',
    pack: 'wearables_accessory_pack',
    archetype: 'wearable_accessory',
    rigClass: 'hinge_mechanism',
    pivot: 'attach-point',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.42, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_back', 'arrow_storage', 'articulated_pouch'],
    sceneTags: ['quiver', 'ranger', 'archer', 'wearable', 'ammo_quiver', 'fantasy', 'back_mount'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 35, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'forest_ranger', options: ['forest_ranger', 'elven_silver', 'crimson_hunter'] },
        strapMode: { type: 'select', group: 'structure', default: 'worn', options: ['worn', 'tucked'] },
        arrowCount: { type: 'number', group: 'structure', default: 5, min: 3, max: 7, step: 1 },
        hasSidePouch: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.25 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Forest Ranger', values: { colorway: 'forest_ranger', strapMode: 'worn', arrowCount: 5, hasSidePouch: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Tucked Compact', values: { colorway: 'forest_ranger', strapMode: 'tucked', arrowCount: 3, hasSidePouch: false, openAmount: 0.0, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Elven Full Quiver', values: { colorway: 'elven_silver', strapMode: 'worn', arrowCount: 7, hasSidePouch: true, openAmount: 0.25, nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Night Watch Open', values: { colorway: 'elven_silver', strapMode: 'worn', arrowCount: 6, hasSidePouch: true, openAmount: 0.75, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Crimson Scout', values: { colorway: 'crimson_hunter', strapMode: 'tucked', arrowCount: 5, hasSidePouch: true, openAmount: 0.5, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['golden_vinyl_ranger', 'elven_longbow', 'broadhead_arrow', 'ranger_cloak'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, strictLayout,
        makeMat, makeMesh, makeOffsetGroup, mountPivotAtLocal,
        makeRoundedBox, makeLatheProfile, makeBeveledExtrude, makeRecessedPanel, makeTaperedTube, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        inferEquipmentRoleProfile, evalWearableClearance, makeTorsoConformedStrap,
        registerStyleUpdater, markNamedPart, addSocket, addCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['forest_ranger', 'elven_silver', 'crimson_hunter'], 'forest_ranger');
    const strapMode = pick(options.strapMode, ['worn', 'tucked'], 'worn');
    const arrowCount = clampInt(options.arrowCount, 3, 7, 5);
    const hasSidePouch = options.hasSidePouch !== undefined ? Boolean(options.hasSidePouch) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, strapMode, arrowCount, hasSidePouch, openAmount, nightMode, scale: S });

    const PALETTES = {
        forest_ranger: { leather: '#7D4E2D', trim: '#4F301B', metal: '#D4A24C', fletch: '#3B8C5A', fletchAccent: '#FFF6E5', wood: '#9C6B3F', core: '#FF9E2C' },
        elven_silver: { leather: '#33594A', trim: '#223A32', metal: '#B8C4D0', fletch: '#EEF5FB', fletchAccent: '#56A846', wood: '#B08556', core: '#00E5FF' },
        crimson_hunter: { leather: '#6B2B30', trim: '#3D1E22', metal: '#C99642', fletch: '#C93B4B', fletchAccent: '#FFF6E5', wood: '#805330', core: '#FF3B6B' }
    };
    const pal = PALETTES[colorway] || PALETTES.forest_ranger;

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const clr = evalWearableClearance('ammo_quiver', {
        pauldronsTier: roleProfile.recommendedPauldronsTier,
        buildWidth: roleProfile.hostBuildWidth,
        fitClearance: 1.0
    });

    const tiltZ = -0.34;
    const backClear = Math.max(0.030, clr.backClearZ || 0.030) * S;
    const L = strictLayout({
        S,
        tiltZ,
        backClear,
        quiverH: 0.48 * S,
        halfH: 0.24 * S,
        rBot: 0.052 * S,
        rMid: 0.068 * S,
        rTop: 0.076 * S,
        ovalX: 1.08,
        ovalZ: 0.86,
        swayAnchorY: 0.14 * S,
        bodyOffsetY: -0.15 * S,
        bodyOffsetZ: 0.058 * S,
        rShaft: 0.0052 * S,
        pouchW: 0.094 * S,
        pouchH: 0.116 * S,
        pouchD: 0.056 * S,
        rVial: 0.017 * S
    });

    const matLeather = makeMat('mat_quiver_leather', 'primary_surface', {
        color: pal.leather, roughness: 0.74, metalness: 0.04, microKind: 'leather', weathering: 'subtle'
    });
    const matTrim = makeMat('mat_quiver_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.80, metalness: 0.03, microKind: 'leather', weathering: 'subtle'
    });
    const matMetal = makeMat('mat_quiver_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matWood = makeMat('mat_quiver_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.70, metalness: 0.02, microKind: 'wood'
    });
    const matFletch = makeMat('mat_fletching_primary', 'cloth_accent', {
        color: pal.fletch, roughness: 0.62, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matFletchAccent = makeMat('mat_fletching_accent', 'cloth_accent', {
        color: pal.fletchAccent, roughness: 0.66, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matDark = makeMat('mat_quiver_dark', 'secondary_trim', {
        color: '#231A15', roughness: 0.90, metalness: 0.02
    });
    const matGlass = makeMat('mat_vial_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.42, depthWrite: false, side: THREE.FrontSide
    });
    const matCore = makeMat('mat_charm_core', 'emissive_core', {
        color: pal.core, roughness: 0.14, metalness: 0.10,
        emissive: pal.core, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: pal.core, dayEmissiveIntensity: 0.28,
        nightEmissive: pal.core, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matCrestDecal = makeCanvasDecal('mat_crest_decal', (ctx, w, h) => {
        drawCivilizationMotif(ctx, w, h, 'elven_filigree', {
            bgColor: pal.trim, primaryColor: pal.metal, accentColor: pal.fletchAccent, transparentBg: false
        });
        ctx.save();
        ctx.translate(w * 0.5, h * 0.5);
        ctx.strokeStyle = pal.metal;
        ctx.lineWidth = w * 0.055;
        ctx.beginPath();
        ctx.arc(0, 0, w * 0.44, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = pal.fletchAccent;
        ctx.beginPath();
        ctx.moveTo(0, -h * 0.30);
        ctx.lineTo(w * 0.11, -h * 0.08);
        ctx.lineTo(w * 0.04, -h * 0.08);
        ctx.lineTo(w * 0.04, h * 0.24);
        ctx.lineTo(-w * 0.04, h * 0.24);
        ctx.lineTo(-w * 0.04, -h * 0.08);
        ctx.lineTo(-w * 0.11, -h * 0.08);
        ctx.closePath();
        ctx.fill();
        ctx.restore();
    }, { size: 256, clipCircle: true, roughness: 0.36, metalness: 0.35 });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.forest_ranger;
        if (matByName.mat_quiver_leather) matByName.mat_quiver_leather.color.set(p.leather);
        if (matByName.mat_quiver_trim) matByName.mat_quiver_trim.color.set(p.trim);
        if (matByName.mat_quiver_metal) matByName.mat_quiver_metal.color.set(p.metal);
        if (matByName.mat_quiver_wood) matByName.mat_quiver_wood.color.set(p.wood);
        if (matByName.mat_fletching_primary) matByName.mat_fletching_primary.color.set(p.fletch);
        if (matByName.mat_fletching_accent) matByName.mat_fletching_accent.color.set(p.fletchAccent);
        if (matByName.mat_charm_core) {
            matByName.mat_charm_core.color.set(p.core);
            setDayEmissive(matByName.mat_charm_core, p.core, 0.28);
            setNightEmissive(matByName.mat_charm_core, p.core, 1.55);
        }
    });

    // 1. Back-Mount Harness Pad & Torso-Conformed Cross-Chest Strap (on animGroup)
    const backPad = markNamedPart(makeMesh('harness_back_pad', makeRoundedBox(0.14 * S, 0.30 * S, 0.024 * S, 0.008 * S, 2, 2.4), matTrim));
    backPad.position.set(0, -0.01 * S, 0.012 * S);
    backPad.rotation.z = L.tiltZ;
    animGroup.add(backPad);

    const upperAnchor = [0.068 * S, 0.135 * S, 0.018 * S];
    const lowerAnchor = [-0.072 * S, -0.155 * S, 0.018 * S];

    const ringGeo = new THREE.TorusGeometry(0.018 * S, 0.0048 * S, 8, 16);
    const upperRing = makeMesh('harness_ring_upper', ringGeo, matMetal);
    upperRing.position.set(upperAnchor[0], upperAnchor[1], upperAnchor[2]);
    const lowerRing = makeMesh('harness_ring_lower', ringGeo, matMetal);
    lowerRing.position.set(lowerAnchor[0], lowerAnchor[1], lowerAnchor[2]);
    animGroup.add(upperRing, lowerRing);

    if (strapMode === 'worn') {
        const strapGeo = makeTorsoConformedStrap(clr, upperAnchor, lowerAnchor, {
            mode: 'cross_chest',
            strapWidth: 0.042 * S,
            strapThick: 0.011 * S,
            clearance: Math.max(0.014, clr.strapClearance || 0.014) * S,
            inBackMountSpace: true,
            zeroOrigin: false
        });
        const chestStrap = markNamedPart(makeMesh('cross_chest_strap', strapGeo, matTrim));
        animGroup.add(chestStrap);

        const chestBuckle = makeMesh('chest_strap_buckle', makeRoundedBox(0.056 * S, 0.046 * S, 0.016 * S, 0.006 * S, 2, 2.3), matMetal);
        const torsoD = (clr.torsoDepth || 0.24) * S;
        chestBuckle.position.set(0.015 * S, 0.02 * S, -torsoD - 0.016 * S);
        chestBuckle.rotation.z = -0.58;
        animGroup.add(chestBuckle);
    } else {
        const tuckTop = makeMesh('strap_tuck_upper', makeRoundedBox(0.040 * S, 0.055 * S, 0.014 * S, 0.005 * S, 2, 2.4), matTrim);
        tuckTop.position.set(upperAnchor[0], upperAnchor[1] - 0.026 * S, upperAnchor[2] + 0.010 * S);
        tuckTop.rotation.z = L.tiltZ;
        const tuckBot = makeMesh('strap_tuck_lower', makeRoundedBox(0.040 * S, 0.055 * S, 0.014 * S, 0.005 * S, 2, 2.4), matTrim);
        tuckBot.position.set(lowerAnchor[0], lowerAnchor[1] + 0.026 * S, lowerAnchor[2] + 0.010 * S);
        tuckBot.rotation.z = L.tiltZ;
        animGroup.add(tuckTop, tuckBot);
    }

    // 2. Articulated Pack Sway Pivot & Tilted Quiver Body
    const packSwayPivot = markNamedPart(mountPivotAtLocal('pack_sway_pivot', animGroup, [0, L.swayAnchorY, L.backClear], {
        role: 'pack_sway', kind: 'rigid_pivot', order: 'XYZ', axes: ['x', 'z'],
        limitsDeg: { x: [-4, 14], z: [-5, 5] }
    }));

    const quiverOffset = makeOffsetGroup(packSwayPivot, 'quiver_tilt_offset', {
        rot: [0, 0, L.tiltZ],
        pos: [0, L.bodyOffsetY, L.bodyOffsetZ]
    });

    const quiverProfile = [
        [0, -L.halfH],
        [L.rBot * 0.92, -L.halfH],
        [L.rBot, -L.halfH + 0.02 * S],
        [L.rBot * 1.12, -L.halfH + 0.12 * S],
        [L.rMid, 0],
        [L.rTop * 0.95, L.halfH - 0.07 * S],
        [L.rTop, L.halfH - 0.01 * S],
        [L.rTop * 0.88, L.halfH],
        [L.rTop * 0.78, L.halfH - 0.01 * S],
        [L.rTop * 0.72, L.halfH - 0.09 * S],
        [0, L.halfH - 0.09 * S]
    ];
    const quiverBody = markNamedPart(makeMesh('quiver_body', makeLatheProfile(quiverProfile, 22, [L.ovalX, 1, L.ovalZ], 35), matLeather));
    quiverOffset.add(quiverBody);

    const throatCap = makeMesh('quiver_throat_lining', makeLatheProfile([
        [0, L.halfH - 0.092 * S],
        [L.rTop * 0.73, L.halfH - 0.092 * S],
        [L.rTop * 0.77, L.halfH - 0.016 * S],
        [L.rTop * 0.74, L.halfH - 0.016 * S],
        [L.rTop * 0.70, L.halfH - 0.086 * S],
        [0, L.halfH - 0.086 * S]
    ], 18, [L.ovalX, 1, L.ovalZ], 40), matDark);
    quiverOffset.add(throatCap);

    // Rolled leather mouth collar + brass studs
    const collarY = L.halfH - 0.016 * S;
    const mouthCollar = markNamedPart(makeMesh('quiver_mouth_collar', makeLatheProfile([
        [L.rTop * 0.86, collarY - 0.024 * S],
        [L.rTop + 0.011 * S, collarY - 0.020 * S],
        [L.rTop + 0.014 * S, collarY],
        [L.rTop + 0.010 * S, collarY + 0.020 * S],
        [L.rTop * 0.84, collarY + 0.022 * S],
        [L.rTop * 0.80, collarY],
        [L.rTop * 0.86, collarY - 0.024 * S]
    ], 22, [L.ovalX, 1, L.ovalZ], 35), matTrim));
    quiverOffset.add(mouthCollar);

    const studGeo = new THREE.SphereGeometry(0.0068 * S, 8, 6);
    for (let i = 0; i < 6; i++) {
        const ang = (i / 6) * Math.PI * 2 + 0.25;
        const stud = makeMesh(`mouth_stud_${i + 1}`, studGeo, matMetal);
        stud.position.set(
            Math.cos(ang) * (L.rTop + 0.013 * S) * L.ovalX,
            collarY,
            Math.sin(ang) * (L.rTop + 0.013 * S) * L.ovalZ
        );
        quiverOffset.add(stud);
    }

    // Reinforced metal base boot + finial
    const baseBoot = markNamedPart(makeMesh('quiver_base_cap', makeLatheProfile([
        [0, -L.halfH - 0.024 * S],
        [L.rBot * 0.42, -L.halfH - 0.018 * S],
        [L.rBot * 1.06, -L.halfH + 0.015 * S],
        [L.rBot * 1.14, -L.halfH + 0.078 * S],
        [L.rBot * 1.02, -L.halfH + 0.084 * S],
        [0, -L.halfH + 0.078 * S]
    ], 20, [L.ovalX, 1, L.ovalZ], 32), matMetal));
    const baseFinial = makeMesh('quiver_base_finial', new THREE.SphereGeometry(0.016 * S, 10, 8), matMetal);
    baseFinial.position.set(0, -L.halfH - 0.028 * S, 0);
    quiverOffset.add(baseBoot, baseFinial);

    // Upper & lower cinch bands with front brass buckles + rear mounting bridges
    const bandSpecs = [
        { name: 'upper', y: 0.115 * S, r: L.rMid + 0.011 * S },
        { name: 'lower', y: -0.095 * S, r: L.rBot * 1.16 + 0.008 * S }
    ];
    for (const bs of bandSpecs) {
        const band = markNamedPart(makeMesh(`quiver_band_${bs.name}`, makeLatheProfile([
            [bs.r - 0.008 * S, bs.y - 0.020 * S],
            [bs.r + 0.004 * S, bs.y - 0.018 * S],
            [bs.r + 0.006 * S, bs.y],
            [bs.r + 0.004 * S, bs.y + 0.018 * S],
            [bs.r - 0.008 * S, bs.y + 0.020 * S]
        ], 20, [L.ovalX, 1, L.ovalZ], 32), matTrim));
        const buckle = makeMesh(`quiver_buckle_${bs.name}`, makeRoundedBox(0.036 * S, 0.044 * S, 0.014 * S, 0.004 * S, 2, 2.4), matMetal);
        buckle.position.set(0, bs.y, (bs.r + 0.005 * S) * L.ovalZ);
        const bridge = makeStrutBetween(
            `harness_bridge_${bs.name}`,
            [0, bs.y, -(bs.r - 0.006 * S) * L.ovalZ],
            [0, bs.y, -(bs.r + 0.024 * S) * L.ovalZ],
            [0.012 * S, 0.012 * S], matTrim, { embed: 0.008 * S, radialSeg: 8 }
        );
        quiverOffset.add(band, buckle, bridge);
    }

    // Laced leather side spine strip + cross-stitching (back_34 & side detail)
    const seamStrip = makeMesh('quiver_seam_strip', makeRoundedBox(0.018 * S, L.quiverH * 0.72, 0.026 * S, 0.005 * S, 2, 2.3), matTrim);
    seamStrip.position.set(-(L.rMid + 0.004 * S) * L.ovalX, 0.01 * S, 0);
    quiverOffset.add(seamStrip);

    for (let sIdx = 0; sIdx < 4; sIdx++) {
        const sy = -0.10 * S + sIdx * 0.068 * S;
        const sx = -(L.rMid + 0.010 * S) * L.ovalX;
        const stitchA = makeStrutBetween(`seam_stitch_a_${sIdx + 1}`, [sx, sy - 0.014 * S, -0.012 * S], [sx, sy + 0.014 * S, 0.012 * S], 0.0034 * S, matFletchAccent, { radialSeg: 6 });
        const stitchB = makeStrutBetween(`seam_stitch_b_${sIdx + 1}`, [sx, sy + 0.014 * S, -0.012 * S], [sx, sy - 0.014 * S, 0.012 * S], 0.0034 * S, matFletchAccent, { radialSeg: 6 });
        quiverOffset.add(stitchA, stitchB);
    }

    // Raised heraldry emblem medallion + circular canvas decal on +Z face
    const emblemPlate = markNamedPart(makeMesh('quiver_emblem_plate', makeLatheProfile([
        [0, 0],
        [0.044 * S, 0],
        [0.046 * S, 0.006 * S],
        [0.040 * S, 0.012 * S],
        [0, 0.012 * S]
    ], 18, [1, 1, 1], 30), matMetal));
    emblemPlate.rotation.x = Math.PI * 0.5;
    emblemPlate.position.set(0, 0.012 * S, (L.rMid - 0.002 * S) * L.ovalZ);
    quiverOffset.add(emblemPlate);

    mountSurfaceDecal('quiver_emblem_decal', emblemPlate, matCrestDecal, [0.068 * S, 0.068 * S], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0035 * S, conformToSurface: 'auto', parent: emblemPlate
    });

    // Asymmetric hanging ranger charm / glowing firefly vial on -X upper band
    const charmGroup = makeMesh('charm_ring', new THREE.TorusGeometry(0.014 * S, 0.0035 * S, 8, 14), matMetal);
    charmGroup.position.set(-(L.rMid + 0.022 * S) * L.ovalX, 0.095 * S, 0.016 * S);
    charmGroup.rotation.y = Math.PI * 0.35;
    quiverOffset.add(charmGroup);

    const vialCap = makeMesh('charm_vial_cap', makeLatheProfile([
        [0, 0.012 * S], [0.011 * S, 0.012 * S], [0.012 * S, 0], [0, 0]
    ], 12), matMetal);
    vialCap.position.set(-(L.rMid + 0.024 * S) * L.ovalX, 0.072 * S, 0.018 * S);
    const vialGlass = makeMesh('charm_vial_glass', makeLatheProfile([
        [0, -0.044 * S], [L.rVial * 0.75, -0.042 * S], [L.rVial, -0.022 * S],
        [L.rVial * 0.88, -0.004 * S], [0.009 * S, 0.002 * S], [0, 0.002 * S]
    ], 14), matGlass, false);
    vialGlass.position.copy(vialCap.position);
    const vialCore = markNamedPart(makeMesh('charm_vial_core', new THREE.OctahedronGeometry(L.rVial * 0.56, 1), matCore, false));
    vialCore.position.set(vialCap.position.x, vialCap.position.y - 0.023 * S, vialCap.position.z);
    quiverOffset.add(vialCap, vialGlass, vialCore);

    // 3. Articulated Arrow Bundle (arrow_bundle_pivot -> quiverOffset)
    const arrowBundlePivot = markNamedPart(mountPivotAtLocal('arrow_bundle_pivot', quiverOffset, [0, L.halfH - 0.07 * S, 0], {
        role: 'arrow_bundle', kind: 'rigid_pivot', order: 'XYZ', axes: ['x', 'z'],
        limitsDeg: { x: [-8, 8], z: [-8, 8] }
    }));

    const vanePts = [
        [0, 0],
        [0.022 * S, 0.012 * S],
        [0.026 * S, 0.058 * S],
        [0.012 * S, 0.078 * S],
        [0, 0.074 * S]
    ];
    const vaneGeo = makeBeveledExtrude(vanePts, 0.0028 * S, 0.0008 * S, { axis: 'z', bevelSegments: 1 });

    for (let i = 0; i < arrowCount; i++) {
        const isHero = i === 0;
        const ringIdx = i - 1;
        const ringCount = Math.max(1, arrowCount - 1);
        const angle = isHero ? 0 : (ringIdx / ringCount) * Math.PI * 2 + 0.35;
        const rad = isHero ? 0 : 0.032 * S;
        const ax = Math.cos(angle) * rad * L.ovalX;
        const az = Math.sin(angle) * rad * L.ovalZ;
        const protrude = (isHero ? 0.235 : 0.185 + (i % 3) * 0.018) * S;
        const shaftLen = protrude + 0.095 * S;

        const arrowGrp = makeOffsetGroup(arrowBundlePivot, `arrow_${i + 1}_offset`, {
            rot: [
                isHero ? 0.02 : (rand() - 0.5) * 0.14 + Math.sin(angle) * 0.06,
                rand() * Math.PI * 2,
                isHero ? -0.02 : (rand() - 0.5) * 0.14 - Math.cos(angle) * 0.06
            ],
            pos: [ax, 0, az]
        });

        const shaft = makeMesh(`arrow_shaft_${i + 1}`, makeTaperedTube([[0, -0.08 * S, 0], [0, protrude, 0]], [L.rShaft, L.rShaft * 0.92], 6, 8), matWood);
        const nock = makeMesh(`arrow_nock_${i + 1}`, makeLatheProfile([
            [0, protrude - 0.002 * S],
            [L.rShaft * 1.32, protrude + 0.004 * S],
            [L.rShaft * 1.15, protrude + 0.018 * S],
            [0, protrude + 0.016 * S]
        ], 10), isHero ? matCore : matMetal, !isHero);
        arrowGrp.add(shaft, nock);

        if (isHero) {
            const runeBand = makeMesh('arrow_hero_rune_band', makeLatheProfile([
                [L.rShaft * 0.95, protrude - 0.105 * S],
                [L.rShaft * 1.28, protrude - 0.098 * S],
                [L.rShaft * 1.28, protrude - 0.082 * S],
                [L.rShaft * 0.95, protrude - 0.075 * S]
            ], 10), matCore, false);
            arrowGrp.add(runeBand);
        }

        const vaneBaseY = protrude - 0.084 * S;
        for (let v = 0; v < 3; v++) {
            const vAng = (v / 3) * Math.PI * 2;
            const vaneMat = v === 0 ? matFletchAccent : matFletch;
            const vane = makeMesh(`arrow_${i + 1}_vane_${v + 1}`, vaneGeo, vaneMat);
            vane.position.set(Math.cos(vAng) * L.rShaft * 0.72, vaneBaseY, Math.sin(vAng) * L.rShaft * 0.72);
            vane.rotation.y = -vAng;
            arrowGrp.add(vane);
        }

        if (shaftLen > 0) arrowGrp.userData.arrowIndex = i + 1;
    }

    // 4. Asymmetric Side Utility Pouch + Articulated Flap Lid (hasSidePouch === true)
    if (hasSidePouch) {
        const pouchX = (L.rBot * 1.15 + L.pouchW * 0.34) * L.ovalX;
        const pouchY = -0.055 * S;
        const pouchZ = 0.024 * S;

        const pouchBody = markNamedPart(makeMesh('side_pouch_body', makeRecessedPanel(
            L.pouchW, L.pouchH, L.pouchD, 0.011 * S, 0.032 * S, 0.008 * S, { upAxis: '+y' }
        ), matTrim));
        pouchBody.position.set(pouchX, pouchY, pouchZ);
        pouchBody.rotation.y = 0.42;
        quiverOffset.add(pouchBody);

        const pouchScroll = makeMesh('pouch_bowstring_spool', makeLatheProfile([
            [0, -0.016 * S], [0.022 * S, -0.016 * S], [0.022 * S, -0.010 * S],
            [0.013 * S, -0.008 * S], [0.013 * S, 0.008 * S],
            [0.022 * S, 0.010 * S], [0.022 * S, 0.016 * S], [0, 0.016 * S]
        ], 14), matFletchAccent);
        pouchScroll.position.set(0, L.pouchH * 0.36, 0);
        pouchBody.add(pouchScroll);

        const flapLidPivot = markNamedPart(mountPivotAtLocal('flap_lid_pivot', pouchBody, [0, L.pouchH * 0.50, -L.pouchD * 0.44], {
            role: 'pouch_flap', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'],
            limitsDeg: { x: [-110, 0] }, defaultOpenRatio: openAmount
        }));
        const flapOffset = makeOffsetGroup(flapLidPivot, 'flap_lid_offset', {
            rot: [-openAmount * 1.48, 0, 0]
        });

        const flapTop = makeMesh('pouch_flap_top', makeRoundedBox(L.pouchW * 1.04, 0.015 * S, L.pouchD * 1.06, 0.005 * S, 2, 2.4), matLeather);
        flapTop.position.set(0, 0.006 * S, L.pouchD * 0.46);
        const flapDrop = makeMesh('pouch_flap_front', makeRoundedBox(L.pouchW * 0.88, 0.048 * S, 0.014 * S, 0.005 * S, 2, 2.4), matLeather);
        flapDrop.position.set(0, -0.016 * S, L.pouchD * 0.96);
        const flapClasp = makeMesh('pouch_flap_clasp', new THREE.CylinderGeometry(0.010 * S, 0.010 * S, 0.008 * S, 10), matMetal);
        flapClasp.rotation.x = Math.PI * 0.5;
        flapClasp.position.set(0, -0.026 * S, L.pouchD * 1.03);
        flapOffset.add(flapTop, flapDrop, flapClasp);
    }

    // 5. Standard Sockets & Analytical Colliders
    addSocket('attach_root', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'ammo_quiver' });
    const mouthDist = L.halfH + 0.06 * S;
    addSocket('arrow_draw', packSwayPivot, [
        -Math.sin(L.tiltZ) * mouthDist,
        L.bodyOffsetY + Math.cos(L.tiltZ) * mouthDist,
        L.bodyOffsetZ
    ], [0, 0, L.tiltZ], { accepts: ['projectile'] });

    addCollider({
        name: 'col_quiver_backplate', type: 'box', parentNode: animGroup,
        center: [0, -0.01 * S, 0.018 * S], halfExtents: [0.09 * S, 0.16 * S, 0.022 * S],
        rot: [0, 0, L.tiltZ], layer: 'equipment'
    });
    addCollider({
        name: 'col_quiver_body', type: 'box', parentNode: packSwayPivot,
        center: [0, L.bodyOffsetY + 0.05 * S, L.bodyOffsetZ],
        halfExtents: [0.11 * S, 0.34 * S, 0.085 * S],
        rot: [0, 0, L.tiltZ], layer: 'equipment'
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked',
        rigMetrics: {}
    });
}