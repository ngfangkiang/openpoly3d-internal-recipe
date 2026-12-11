// Asset: sword_scabbard | Pack: wearables_accessory_pack | OpenPoly3D V1.0 Recipe
// Sculpted leather-wrapped hardwood scabbard with forged locket/chape furniture, hinged throat retention clasp,
// cross-chest baldric harness, asymmetric whetstone pouch, heraldic medallion decal, and skinned cord tassel.

export const meta = {
    id: 'sword_scabbard',
    name: 'Sword Scabbard',
    pack: 'wearables_accessory_pack',
    archetype: 'wearable_accessory',
    rigClass: 'hinge_mechanism',
    pivot: 'attach-point',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.42, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_back', 'weapon_sheath', 'openable_clasp'],
    sceneTags: ['scabbard', 'sheath', 'sword', 'wearable', 'medieval', 'fantasy', 'back_mount'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 35, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'royal_paladin', options: ['royal_paladin', 'shadow_ranger', 'imperial_jade'] },
        strapMode: { type: 'select', group: 'structure', default: 'worn', options: ['worn', 'tucked'] },
        lengthRatio: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.25, step: 0.05 },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.25 },
        hasTasselAndGem: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Royal Paladin Baldric',
            values: { colorway: 'royal_paladin', strapMode: 'worn', lengthRatio: 1.0, openAmount: 0.0, hasTasselAndGem: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Belt Sheath',
            values: { colorway: 'shadow_ranger', strapMode: 'tucked', lengthRatio: 0.85, openAmount: 0.0, hasTasselAndGem: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Greatsword Sheath',
            values: { colorway: 'royal_paladin', strapMode: 'worn', lengthRatio: 1.25, openAmount: 0.25, hasTasselAndGem: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Night Runed Unclasped',
            values: { colorway: 'imperial_jade', strapMode: 'worn', lengthRatio: 1.1, openAmount: 0.75, hasTasselAndGem: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Ranger Scout Tucked',
            values: { colorway: 'shadow_ranger', strapMode: 'tucked', lengthRatio: 1.15, openAmount: 0.5, hasTasselAndGem: true, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['knight_longsword', 'paladin_belt_pouch', 'royal_heraldic_shield', 'ranger_leather_quiver'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, strictLayout, lodSeg,
        makeMat, makeMesh, makeGroup, makeOffsetGroup, mountPivotAtLocal, makeBonePivot,
        makeRoundedBox, makeLoftSurface, makeLatheProfile, makeRecessedPanel, makeTaperedTube, makeFaceted,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif, makeSkinnedTube,
        inferEquipmentRoleProfile, evalWearableClearance, makeTorsoConformedStrap,
        registerStyleUpdater, markNamedPart, addSocket, addCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['royal_paladin', 'shadow_ranger', 'imperial_jade'], 'royal_paladin');
    const strapMode = pick(options.strapMode, ['worn', 'tucked'], 'worn');
    const lengthRatio = clamp(options.lengthRatio, 0.85, 1.25, 1.0);
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const hasTasselAndGem = options.hasTasselAndGem !== undefined ? Boolean(options.hasTasselAndGem) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, strapMode, lengthRatio, openAmount, hasTasselAndGem, nightMode, scale: S });

    const PALETTES = {
        royal_paladin: {
            leather: '#5A3A22', strap: '#3E2615', metal: '#D4A24C',
            lining: '#8C2332', wood: '#7A4F2B', gem: '#00E5FF', motif: 'medieval_heraldry'
        },
        shadow_ranger: {
            leather: '#2F363D', strap: '#22262B', metal: '#98A4B0',
            lining: '#2B5B3F', wood: '#5A402A', gem: '#FF9E2C', motif: 'elven_filigree'
        },
        imperial_jade: {
            leather: '#6B242B', strap: '#3A1A1E', metal: '#C9973E',
            lining: '#1F4D3E', wood: '#633B22', gem: '#38F2A6', motif: 'east_asian_wadang'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.royal_paladin;

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const clr = evalWearableClearance('backpack', {
        pauldronsTier: roleProfile.recommendedPauldronsTier,
        buildWidth: roleProfile.hostBuildWidth,
        fitClearance: 1.0
    });

    const L = strictLayout({
        S,
        mountZ: Math.max(0.032 * S, (clr.backClearZ || 0.032) * S),
        hubY: 0.08 * S,
        totalLen: 0.88 * S * lengthRatio,
        mouthY: 0.34 * S * lengthRatio,
        tipY: -0.54 * S * lengthRatio,
        sheathHalfW: 0.044 * S,
        sheathHalfD: 0.019 * S,
        locketH: 0.115 * S,
        midBandH: 0.064 * S,
        midBandY: 0.04 * S * lengthRatio,
        chapeH: 0.19 * S * lengthRatio,
        cantRad: strapMode === 'worn' ? -0.42 : -0.18,
        rRing: 0.018 * S,
        rRivet: 0.0052 * S,
        rMedallion: 0.025 * S,
        rFinial: 0.015 * S
    });

    const scabbardProfile = [
        [1.0, 0.0], [0.74, 0.72], [0.0, 1.0], [-0.74, 0.72],
        [-1.0, 0.0], [-0.74, -0.72], [0.0, -1.0], [0.74, -0.72]
    ];

    const matLeather = makeMat('mat_scabbard_leather', 'primary_surface', {
        color: pal.leather, roughness: 0.72, metalness: 0.04, microKind: 'leather', weathering: 'subtle'
    });
    const matStrap = makeMat('mat_scabbard_strap', 'secondary_trim', {
        color: pal.strap, roughness: 0.78, metalness: 0.03, microKind: 'leather'
    });
    const matMetal = makeMat('mat_scabbard_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90, weathering: 'subtle'
    });
    const matLining = makeMat('mat_scabbard_lining', 'cloth_accent', {
        color: pal.lining, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matWood = makeMat('mat_scabbard_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.70, metalness: 0.03, microKind: 'wood'
    });
    const matGem = makeMat('mat_scabbard_gem', 'emissive_core', {
        color: pal.gem, roughness: 0.12, metalness: 0.12,
        emissive: pal.gem, emissiveIntensity: nightMode ? 1.45 : 0.22,
        dayEmissive: pal.gem, dayEmissiveIntensity: 0.22,
        nightEmissive: pal.gem, nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    const matCrestDecal = makeCanvasDecal('decal_scabbard_crest', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, pal.motif, {
            bgColor: pal.strap, primaryColor: pal.metal, accentColor: pal.gem, transparentBg: false
        });
    }, { size: 256, clipCircle: true, roughness: 0.34, metalness: 0.32 });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.royal_paladin;
        if (matByName.mat_scabbard_leather) matByName.mat_scabbard_leather.color.set(p.leather);
        if (matByName.mat_scabbard_strap) matByName.mat_scabbard_strap.color.set(p.strap);
        if (matByName.mat_scabbard_metal) matByName.mat_scabbard_metal.color.set(p.metal);
        if (matByName.mat_scabbard_lining) matByName.mat_scabbard_lining.color.set(p.lining);
        if (matByName.mat_scabbard_wood) matByName.mat_scabbard_wood.color.set(p.wood);
        if (matByName.mat_scabbard_gem) {
            matByName.mat_scabbard_gem.color.set(p.gem);
            setDayEmissive(matByName.mat_scabbard_gem, p.gem, 0.22);
            setNightEmissive(matByName.mat_scabbard_gem, p.gem, 1.45);
        }
    });

    // 1. Back-Mount Leather Frog & Optional Torso-Conformed Baldric Harness (on animGroup)
    const frogPlate = markNamedPart(makeMesh('harness_frog_plate',
        makeRoundedBox(0.115 * S, 0.145 * S, 0.022 * S, 0.008 * S, 2, 2.4), matStrap));
    frogPlate.position.set(0, L.hubY, 0.011 * S);
    animGroup.add(frogPlate);

    const frogBridge = makeMesh('harness_frog_bridge',
        makeRoundedBox(0.068 * S, 0.088 * S, 0.032 * S, 0.009 * S, 2, 2.4), matMetal);
    frogBridge.position.set(0, L.hubY, L.mountZ * 0.62);
    animGroup.add(frogBridge);

    for (const [rx, ry, tag] of [[-0.038, 0.052, 'tl'], [0.038, 0.052, 'tr'], [-0.038, -0.052, 'bl'], [0.038, -0.052, 'br']]) {
        const riv = makeMesh(`frog_rivet_${tag}`, new THREE.SphereGeometry(L.rRivet, 8, 6), matMetal);
        riv.scale.set(1, 1, 0.55);
        riv.position.set(rx * S, L.hubY + ry * S, 0.022 * S);
        animGroup.add(riv);
    }

    if (strapMode === 'worn') {
        const baldricGeo = makeTorsoConformedStrap(clr,
            [-0.11 * S, L.hubY + 0.14 * S, 0.010 * S],
            [0.12 * S, L.hubY - 0.17 * S, 0.010 * S],
            { mode: 'cross_chest', clearance: 0.016 * S, strapWidth: 0.044 * S, strapThick: 0.012 * S }
        );
        const baldricStrap = markNamedPart(makeMesh('baldric_chest_strap', baldricGeo, matStrap));
        animGroup.add(baldricStrap);

        const buckleFrame = makeMesh('baldric_back_buckle',
            makeRoundedBox(0.056 * S, 0.044 * S, 0.016 * S, 0.005 * S, 2, 2.3), matMetal);
        buckleFrame.position.set(-0.042 * S, L.hubY + 0.065 * S, 0.020 * S);
        buckleFrame.rotation.z = -0.58;
        const keeperLoop = makeMesh('baldric_keeper_loop',
            makeRoundedBox(0.052 * S, 0.020 * S, 0.018 * S, 0.005 * S, 2, 2.4), matMetal);
        keeperLoop.position.set(0.046 * S, L.hubY - 0.068 * S, 0.020 * S);
        keeperLoop.rotation.z = -0.58;
        animGroup.add(buckleFrame, keeperLoop);
    }

    // 2. Articulated Scabbard Sway Pivot (Zeroed Rest Pose + Diagonal Cant Offset)
    const packSwayPivot = markNamedPart(mountPivotAtLocal('pack_sway_pivot', animGroup, [0, L.hubY, L.mountZ], {
        role: 'scabbard_sway', kind: 'rigid_pivot', order: 'XYZ',
        axes: ['x', 'z'], limitsDeg: { x: [-4, 14], z: [-5, 5] }
    }));

    const scabbardCantOffset = makeOffsetGroup(packSwayPivot, 'scabbard_cant_offset', {
        rot: [0, 0, L.cantRad], pos: [0, -0.02 * S, 0.024 * S]
    });

    // 3. Primary Mass: Sculpted Tapered Leather-Wrapped Scabbard Body
    const bodyGeo = makeLoftSurface([[0, L.mouthY, 0], [0, L.tipY, 0]], [
        { t: 0.0, profile: scabbardProfile, scaleX: L.sheathHalfW, scaleY: L.sheathHalfD },
        { t: 0.35, profile: scabbardProfile, scaleX: L.sheathHalfW * 0.94, scaleY: L.sheathHalfD * 0.96 },
        { t: 0.72, profile: scabbardProfile, scaleX: L.sheathHalfW * 0.78, scaleY: L.sheathHalfD * 0.85 },
        { t: 0.94, profile: scabbardProfile, scaleX: L.sheathHalfW * 0.44, scaleY: L.sheathHalfD * 0.62 },
        { t: 1.0, profile: scabbardProfile, scaleX: L.sheathHalfW * 0.16, scaleY: L.sheathHalfD * 0.34 }
    ], { tubularSeg: lodSeg(14, 8), radialSeg: 8, normalHint: [1, 0, 0], binormalHint: [0, 0, 1] });
    const scabbardBody = markNamedPart(makeMesh('scabbard_leather_body', bodyGeo, matLeather));
    scabbardCantOffset.add(scabbardBody);

    // Front central spine ridge + Back stitched leather welting seam (4-view polish)
    const frontSpine = makeMesh('scabbard_front_spine', makeTaperedTube(
        [[0, L.mouthY - L.locketH * 0.85, L.sheathHalfD * 0.88], [0, L.tipY + L.chapeH * 0.85, L.sheathHalfD * 0.68]],
        [0.0055 * S, 0.0038 * S], 10, 6
    ), matStrap);
    const backWelt = makeMesh('scabbard_back_welt', makeTaperedTube(
        [[0, L.mouthY - L.locketH * 0.85, -L.sheathHalfD * 0.88], [0, L.tipY + L.chapeH * 0.85, -L.sheathHalfD * 0.68]],
        [0.0062 * S, 0.0044 * S], 10, 6
    ), matStrap);
    scabbardCantOffset.add(frontSpine, backWelt);

    // Recessed Dark Felt Throat Mouth (visible from top_down)
    const throatLip = markNamedPart(makeMesh('scabbard_throat_lip',
        makeRecessedPanel(L.sheathHalfW * 2.34, 0.026 * S, L.sheathHalfD * 2.46, 0.008 * S, 0.018 * S, 0.004 * S, { upAxis: '+y' }),
        matMetal));
    throatLip.position.set(0, L.mouthY + 0.009 * S, 0);
    const throatLining = makeMesh('scabbard_throat_lining',
        makeRoundedBox(L.sheathHalfW * 1.62, 0.012 * S, L.sheathHalfD * 1.25, 0.003 * S, 2, 2.2), matLining);
    throatLining.position.set(0, L.mouthY + 0.006 * S, 0);
    scabbardCantOffset.add(throatLip, throatLining);

    // 4. Secondary Mass: Forged Locket Collar, Mid Suspension Band & Tapered Chape
    const locketGeo = makeLoftSurface([[0, L.mouthY + 0.002 * S, 0], [0, L.mouthY - L.locketH, 0]], [
        { t: 0.0, profile: scabbardProfile, scaleX: L.sheathHalfW + 0.006 * S, scaleY: L.sheathHalfD + 0.006 * S },
        { t: 0.5, profile: scabbardProfile, scaleX: L.sheathHalfW + 0.005 * S, scaleY: L.sheathHalfD + 0.005 * S },
        { t: 1.0, profile: scabbardProfile, scaleX: L.sheathHalfW * 0.96 + 0.005 * S, scaleY: L.sheathHalfD * 0.98 + 0.005 * S }
    ], { tubularSeg: 6, radialSeg: 8, normalHint: [1, 0, 0], binormalHint: [0, 0, 1] });
    const locketMesh = markNamedPart(makeMesh('scabbard_locket_collar', locketGeo, matMetal));
    scabbardCantOffset.add(locketMesh);

    const locketTrimBot = makeMesh('scabbard_locket_trim_bot',
        makeRoundedBox(L.sheathHalfW * 2.24, 0.014 * S, L.sheathHalfD * 2.48, 0.005 * S, 2, 2.4), matMetal);
    locketTrimBot.position.set(0, L.mouthY - L.locketH, 0);
    scabbardCantOffset.add(locketTrimBot);

    const midBandGeo = makeLoftSurface([[0, L.midBandY + L.midBandH * 0.5, 0], [0, L.midBandY - L.midBandH * 0.5, 0]], [
        { t: 0.0, profile: scabbardProfile, scaleX: L.sheathHalfW * 0.94 + 0.006 * S, scaleY: L.sheathHalfD * 0.96 + 0.006 * S },
        { t: 1.0, profile: scabbardProfile, scaleX: L.sheathHalfW * 0.90 + 0.006 * S, scaleY: L.sheathHalfD * 0.94 + 0.006 * S }
    ], { tubularSeg: 4, radialSeg: 8, normalHint: [1, 0, 0], binormalHint: [0, 0, 1] });
    const midBandMesh = markNamedPart(makeMesh('scabbard_mid_band', midBandGeo, matMetal));
    scabbardCantOffset.add(midBandMesh);

    // Twin Suspension Ring Bosses & Hanging Rings (Locket & Mid-Band)
    for (const [bandY, tag, wMul] of [[L.mouthY - L.locketH * 0.52, 'upper', 1.0], [L.midBandY, 'lower', 0.92]]) {
        const ringBoss = makeMesh(`scabbard_ring_boss_${tag}`,
            makeRoundedBox(0.018 * S, 0.022 * S, 0.018 * S, 0.005 * S, 2, 2.4), matMetal);
        ringBoss.position.set(L.sheathHalfW * wMul + 0.008 * S, bandY, 0);
        const ringTorus = makeMesh(`scabbard_suspension_ring_${tag}`,
            new THREE.TorusGeometry(L.rRing, 0.0042 * S, 8, lodSeg(14, 10)), matMetal);
        ringTorus.position.set(L.sheathHalfW * wMul + 0.016 * S + L.rRing * 0.72, bandY, 0);
        ringTorus.rotation.y = Math.PI * 0.5;
        scabbardCantOffset.add(ringBoss, ringTorus);
    }

    // Leather Suspension Belt Wraps connecting scabbard bands
    for (const [wy, tag] of [[L.mouthY - L.locketH - 0.028 * S, 'upper'], [L.midBandY - L.midBandH * 0.5 - 0.024 * S, 'lower']]) {
        const wrapBelt = makeMesh(`scabbard_leather_wrap_${tag}`,
            makeRoundedBox(L.sheathHalfW * 2.10, 0.026 * S, L.sheathHalfD * 2.28, 0.006 * S, 2, 2.4), matStrap);
        wrapBelt.position.set(0, wy, 0);
        scabbardCantOffset.add(wrapBelt);
    }

    // Sculpted Tapered Chape + Watertight Drag Finial
    const chapeTopY = L.tipY + L.chapeH;
    const chapeGeo = makeLoftSurface([[0, chapeTopY, 0], [0, L.tipY - 0.006 * S, 0]], [
        { t: 0.0, profile: scabbardProfile, scaleX: L.sheathHalfW * 0.74 + 0.006 * S, scaleY: L.sheathHalfD * 0.82 + 0.006 * S },
        { t: 0.6, profile: scabbardProfile, scaleX: L.sheathHalfW * 0.48 + 0.005 * S, scaleY: L.sheathHalfD * 0.66 + 0.005 * S },
        { t: 1.0, profile: scabbardProfile, scaleX: L.sheathHalfW * 0.18 + 0.004 * S, scaleY: L.sheathHalfD * 0.36 + 0.004 * S }
    ], { tubularSeg: 8, radialSeg: 8, normalHint: [1, 0, 0], binormalHint: [0, 0, 1] });
    const chapeMesh = markNamedPart(makeMesh('scabbard_chape_shoe', chapeGeo, matMetal));
    scabbardCantOffset.add(chapeMesh);

    const chapeCollar = makeMesh('scabbard_chape_collar',
        makeRoundedBox(L.sheathHalfW * 1.66, 0.015 * S, L.sheathHalfD * 1.98, 0.005 * S, 2, 2.4), matMetal);
    chapeCollar.position.set(0, chapeTopY, 0);
    const finialGeo = makeLatheProfile([
        [0, 0.016 * S], [L.rFinial * 0.68, 0.014 * S], [L.rFinial, 0.0],
        [L.rFinial * 0.82, -0.016 * S], [L.rFinial * 0.34, -0.032 * S], [0, -0.038 * S]
    ], lodSeg(14, 10));
    const chapeFinial = markNamedPart(makeMesh('scabbard_chape_finial', finialGeo, matMetal));
    chapeFinial.position.set(0, L.tipY - 0.010 * S, 0);
    scabbardCantOffset.add(chapeCollar, chapeFinial);

    // 5. Articulated Throat Retention Clasp (flap_lid_pivot at upper-rear rim)
    const flapLidPivot = markNamedPart(mountPivotAtLocal('flap_lid_pivot', scabbardCantOffset,
        [0, L.mouthY + 0.014 * S, -L.sheathHalfD * 1.08],
        { role: 'retention_clasp', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-110, 0] }, defaultOpenRatio: openAmount }
    ));
    const claspOpenOffset = makeOffsetGroup(flapLidPivot, 'clasp_open_offset', {
        rot: [-openAmount * 1.65, 0, 0]
    });
    const claspHingePin = makeMesh('clasp_hinge_pin',
        new THREE.CylinderGeometry(0.006 * S, 0.006 * S, 0.044 * S, 8), matMetal);
    claspHingePin.rotation.z = Math.PI * 0.5;
    const claspStrap = makeMesh('clasp_retention_strap',
        makeRoundedBox(0.026 * S, 0.010 * S, L.sheathHalfD * 2.38, 0.004 * S, 2, 2.3), matStrap);
    claspStrap.position.set(0, 0.008 * S, L.sheathHalfD * 1.12);
    const claspBuckle = makeMesh('clasp_front_buckle',
        makeRoundedBox(0.032 * S, 0.022 * S, 0.010 * S, 0.004 * S, 2, 2.3), matMetal);
    claspBuckle.position.set(0, -0.004 * S, L.sheathHalfD * 2.26);
    claspOpenOffset.add(claspHingePin, claspStrap, claspBuckle);

    // 6. Heraldic Medallion + Surface Decal & Asymmetric Whetstone Pouch (Tertiary Storytelling)
    const crestMedallion = markNamedPart(makeMesh('scabbard_crest_medallion',
        makeRoundedBox(L.rMedallion * 2.0, L.rMedallion * 2.0, 0.012 * S, 0.005 * S, 2, 2.5), matMetal));
    crestMedallion.position.set(0, L.midBandY, L.sheathHalfD + 0.008 * S);
    scabbardCantOffset.add(crestMedallion);
    mountSurfaceDecal('decal_scabbard_crest_mesh', crestMedallion, matCrestDecal,
        [L.rMedallion * 1.68, L.rMedallion * 1.68],
        { face: '+z', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: scabbardCantOffset }
    );

    const sidePouchGroup = makeGroup('scabbard_whetstone_pouch_grp');
    sidePouchGroup.position.set(-L.sheathHalfW - 0.018 * S, L.midBandY - 0.02 * S, 0.004 * S);
    const pouchBody = markNamedPart(makeMesh('scabbard_whetstone_pouch',
        makeRoundedBox(0.034 * S, 0.082 * S, 0.028 * S, 0.008 * S, 2, 2.4), matStrap));
    const pouchFlap = makeMesh('scabbard_whetstone_flap',
        makeRoundedBox(0.036 * S, 0.024 * S, 0.030 * S, 0.007 * S, 2, 2.4), matLeather);
    pouchFlap.position.set(0, 0.032 * S, 0.002 * S);
    const pouchStone = makeMesh('scabbard_whetstone_handle',
        makeRoundedBox(0.018 * S, 0.024 * S, 0.016 * S, 0.005 * S, 2, 2.3), matWood);
    pouchStone.position.set(0, 0.046 * S, 0);
    const pouchStud = makeMesh('scabbard_pouch_stud', new THREE.SphereGeometry(L.rRivet * 1.15, 8, 6), matMetal);
    pouchStud.position.set(0, 0.022 * S, 0.016 * S);
    sidePouchGroup.add(pouchBody, pouchFlap, pouchStone, pouchStud);
    scabbardCantOffset.add(sidePouchGroup);

    // Chunky Metal Furniture Rivets (Front & Back)
    for (const zSgn of [1, -1]) {
        for (const [ry, tag] of [[L.mouthY - 0.03 * S, 'top'], [L.mouthY - L.locketH + 0.024 * S, 'locket'], [chapeTopY - 0.028 * S, 'chape']]) {
            const riv = makeMesh(`scabbard_rivet_${tag}_${zSgn > 0 ? 'f' : 'b'}`, new THREE.SphereGeometry(L.rRivet, 8, 6), matMetal);
            riv.scale.set(1, 1, 0.55);
            riv.position.set(0, ry, zSgn * (L.sheathHalfD + 0.0055 * S));
            scabbardCantOffset.add(riv);
        }
    }

    // 7. Optional Structure Toggle: Faceted Rune Core Gem + Skinned Cord Tassel
    if (hasTasselAndGem) {
        const gemBezel = makeMesh('scabbard_gem_bezel',
            makeRoundedBox(0.034 * S, 0.044 * S, 0.014 * S, 0.006 * S, 2, 2.4), matMetal);
        gemBezel.position.set(0, L.mouthY - L.locketH * 0.46, L.sheathHalfD + 0.008 * S);
        scabbardCantOffset.add(gemBezel);

        const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', scabbardCantOffset,
            [0, L.mouthY - L.locketH * 0.46, L.sheathHalfD + 0.016 * S],
            { role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ', axes: ['z'], limitsDeg: { z: [-360, 360] } }
        ));
        const runeGem = makeMesh('scabbard_rune_gem', makeFaceted(new THREE.OctahedronGeometry(0.014 * S, 0)), matGem, false);
        runeGem.scale.set(0.82, 1.35, 0.58);
        corePivot.add(runeGem);

        for (const xSgn of [-1, 1]) {
            const runePip = makeMesh(`scabbard_rune_pip_${xSgn < 0 ? 'l' : 'r'}`,
                makeRoundedBox(0.008 * S, 0.018 * S, 0.006 * S, 0.002 * S, 2, 2.2), matGem, false);
            runePip.position.set(xSgn * 0.026 * S, L.mouthY - L.locketH * 0.46, L.sheathHalfD + 0.006 * S);
            scabbardCantOffset.add(runePip);
        }

        const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', scabbardCantOffset,
            [-L.sheathHalfW - 0.008 * S, L.mouthY - L.locketH * 0.52, 0.004 * S],
            { role: 'tassel_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-25, 35], z: [-25, 25] } }
        ));
        const tasselCap = makeMesh('tassel_bell_cap',
            makeLatheProfile([[0, 0.010 * S], [0.009 * S, 0.006 * S], [0.011 * S, -0.012 * S], [0, -0.014 * S]], 10), matMetal);
        tasselCap.position.set(0, -0.006 * S, 0);
        tasselPivot.add(tasselCap);

        makeSkinnedTube('scabbard_cord_tassel', [
            [0, -0.004 * S, 0],
            [-0.012 * S, -0.058 * S, 0.006 * S],
            [-0.018 * S, -0.118 * S, 0.010 * S],
            [-0.015 * S, -0.175 * S, 0.008 * S]
        ], [0.0055 * S, 0.005 * S, 0.0085 * S, 0.0135 * S], matLining, {
            boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, pinRoot: true, tubularSeg: 10, radialSeg: 8
        });
    }

    // 8. Standard Sockets & Analytical Colliders
    addSocket('attach_root', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'backpack' });
    addSocket('weapon_draw', scabbardCantOffset, [0, L.mouthY + 0.018 * S, 0], [0, 0, 0], { accepts: ['weapon_melee'] });

    addCollider({
        name: 'col_harness_frog', type: 'box', parentNode: animGroup,
        center: [0, L.hubY, 0.014 * S], halfExtents: [0.065 * S, 0.08 * S, 0.022 * S], layer: 'equipment'
    });
    addCollider({
        name: 'col_scabbard_body', type: 'box', parentNode: scabbardCantOffset,
        center: [0, (L.mouthY + L.tipY) * 0.5, 0],
        halfExtents: [L.sheathHalfW * 1.45, L.totalLen * 0.52, L.sheathHalfD * 1.55], layer: 'equipment'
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