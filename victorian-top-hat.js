// Asset: victorian_top_hat | Pack: wearables_accessory_pack | OpenPoly3D V1.0 Recipe
// Bell-crowned Victorian top hat with rolled D'Orsay brim, grosgrain bow, brass crest, skinned plume, and hinged secret crown bay.
export const meta = {
    id: 'victorian_top_hat',
    name: 'Victorian Top Hat',
    pack: 'wearables_accessory_pack',
    archetype: 'wearable_accessory',
    rigClass: 'handheld_showcase',
    pivot: 'attach-point',
    shading: 'hybrid',
    gridSnap: 0,
    placement: {
        surface: 'socket',
        clearanceRadius: 0.28,
        canStackOnTop: false,
        defaultForwardAxis: '+Z',
        upAxis: '+Y',
        hairOcclusion: 'none'
    },
    affordances: ['equippable_head', 'openable_crown_bay'],
    sceneTags: ['hat', 'top_hat', 'victorian', 'wearable', 'headgear', 'gentleman', 'magician'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 35, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'obsidian_silk', options: ['obsidian_silk', 'royal_velvet', 'copper_dandy'] },
        fitClearance: { type: 'number', group: 'proportion', default: 1.0, min: 0.9, max: 1.2, step: 0.05 },
        crownRatio: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.35, step: 0.05 },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.1 },
        hasPlume: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Obsidian Gentleman', values: { colorway: 'obsidian_silk', fitClearance: 1.0, crownRatio: 1.0, openAmount: 0.0, hasPlume: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Opera Hat', values: { colorway: 'obsidian_silk', fitClearance: 0.95, crownRatio: 0.8, openAmount: 0.0, hasPlume: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Royal Stovepipe', values: { colorway: 'royal_velvet', fitClearance: 1.15, crownRatio: 1.35, openAmount: 0.0, hasPlume: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Arcane Open Bay', values: { colorway: 'royal_velvet', fitClearance: 1.05, crownRatio: 1.1, openAmount: 0.5, hasPlume: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Copper Dandy', values: { colorway: 'copper_dandy', fitClearance: 1.0, crownRatio: 0.9, openAmount: 0.0, hasPlume: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['brass_monocle_eyewear', 'gentleman_cane_sword', 'velvet_opera_cape', 'pocket_watch_relic'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, lodSeg, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube, makeSmoothBlob, makeFaceted, makeFeatherGeo,
        makeCanvasDecal, mountSurfaceDecal, makeSkinnedTube,
        inferEquipmentRoleProfile, evalWearableClearance,
        registerStyleUpdater, markNamedPart, addSocket, addCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['obsidian_silk', 'royal_velvet', 'copper_dandy'], 'obsidian_silk');
    const fitClearance = clamp(options.fitClearance, 0.9, 1.2, 1.0);
    const crownRatio = clamp(options.crownRatio, 0.8, 1.35, 1.0);
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const hasPlume = options.hasPlume !== undefined ? Boolean(options.hasPlume) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, fitClearance, crownRatio, openAmount, hasPlume, nightMode, scale: S });

    const PALETTES = {
        obsidian_silk: {
            felt: '#262A32', ribbon: '#A8283A', brass: '#D4A24C',
            leather: '#5A3A22', plume: '#FFF6E5', velvet: '#6E1E2C', core: '#FF9E2C', card: '#FFF7E8'
        },
        royal_velvet: {
            felt: '#243B6B', ribbon: '#7E326B', brass: '#E0B45A',
            leather: '#4A2E1B', plume: '#E8F6FF', velvet: '#3A1D4D', core: '#00E5FF', card: '#F4F8FF'
        },
        copper_dandy: {
            felt: '#4F3629', ribbon: '#2E6F40', brass: '#C87D44',
            leather: '#7A4E2D', plume: '#F5E6C8', velvet: '#204A2E', core: '#FF3B6B', card: '#FAF0DC'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.obsidian_silk;

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const clr = evalWearableClearance('hat', {
        headH: 0.42,
        fitClearance,
        buildWidth: roleProfile.hostBuildWidth,
        hairVolume: 1.0
    });

    const baseInnerRx = Math.max(0.132, clr.innerRx || 0.145) * S;
    const baseInnerRz = Math.max(0.140, clr.innerRz || 0.155) * S;
    const ovalZ = baseInnerRz / baseInnerRx;
    const wallThick = 0.016 * S;
    const rOuterX = baseInnerRx + wallThick;
    const crownH = 0.24 * S * crownRatio;
    const cavityTopY = Math.min(crownH * 0.48, Math.max(0.055 * S, (clr.crownClearY || 0.045) * S + 0.025 * S));
    const bayFloorY = cavityTopY + 0.018 * S;

    const L = strictLayout({
        S,
        ovalZ,
        rInnerX: baseInnerRx,
        rInnerZ: baseInnerRz,
        rOuterX,
        rOuterZ: rOuterX * ovalZ,
        rMidX: rOuterX * 0.935,
        rTopX: rOuterX * 1.075,
        rTopZ: rOuterX * 1.075 * ovalZ,
        rBayInnerX: rOuterX * 0.86,
        rBrimX: rOuterX + 0.068 * S,
        rBrimZ: (rOuterX + 0.068 * S) * ovalZ,
        crownH,
        cavityTopY,
        bayFloorY,
        bandBotY: 0.018 * S,
        bandTopY: 0.072 * S,
        bandMidY: 0.045 * S,
        rBandX: rOuterX + 0.007 * S,
        rBandZ: (rOuterX + 0.007 * S) * ovalZ,
        radialSeg: lodSeg(28, 16),
        tubeSeg: lodSeg(28, 16)
    });

    const matFelt = makeMat('mat_hat_felt', 'primary_surface', {
        color: pal.felt, roughness: 0.86, metalness: 0.02, microTexture: true, microKind: 'cloth_fold'
    });
    const matRibbon = makeMat('mat_hat_ribbon', 'cloth_accent', {
        color: pal.ribbon, roughness: 0.44, metalness: 0.06, microTexture: true, microKind: 'cloth'
    });
    const matBrass = makeMat('mat_hat_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matLeather = makeMat('mat_hat_leather', 'secondary_trim', {
        color: pal.leather, roughness: 0.72, metalness: 0.04, microTexture: true, microKind: 'leather'
    });
    const matPlume = makeMat('mat_hat_plume', 'cloth_accent', {
        color: pal.plume, roughness: 0.62, metalness: 0.02, microTexture: true, microKind: 'cloth_fold'
    });
    const matVelvet = makeMat('mat_hat_velvet', 'cloth_accent', {
        color: pal.velvet, roughness: 0.88, metalness: 0.01, microTexture: true, microKind: 'cloth_fold'
    });
    const matCard = makeMat('mat_hat_card', 'secondary_trim', {
        color: pal.card, roughness: 0.52, metalness: 0.02
    });
    const matCore = makeMat('mat_hat_core', 'emissive_core', {
        color: pal.core, roughness: 0.12, metalness: 0.12,
        emissive: pal.core, emissiveIntensity: nightMode ? 1.45 : 0.25,
        dayEmissive: pal.core, dayEmissiveIntensity: 0.25,
        nightEmissive: pal.core, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const decalCrestMat = makeCanvasDecal('mat_hat_crest_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#241B14';
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.46, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#E0B45A';
        ctx.lineWidth = w * 0.055;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.40, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = '#FFF6E5';
        ctx.font = `bold ${Math.round(w * 0.36)}px serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('V', w * 0.5, h * 0.52, w * 0.52);
    }, { size: 256, clipCircle: true, roughness: 0.34, metalness: 0.30 });

    const decalCardMat = makeCanvasDecal('mat_hat_card_decal', (ctx, w, h) => {
        ctx.fillStyle = '#FFF7E8';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#C93B4B';
        ctx.lineWidth = w * 0.04;
        ctx.strokeRect(w * 0.08, h * 0.08, w * 0.84, h * 0.84);
        ctx.fillStyle = '#1E222A';
        ctx.font = `bold ${Math.round(w * 0.24)}px serif`;
        ctx.textAlign = 'left';
        ctx.textBaseline = 'top';
        ctx.fillText('A', w * 0.14, h * 0.12, w * 0.30);
        ctx.beginPath();
        ctx.moveTo(w * 0.5, h * 0.28);
        ctx.bezierCurveTo(w * 0.72, h * 0.46, w * 0.74, h * 0.66, w * 0.54, h * 0.64);
        ctx.lineTo(w * 0.58, h * 0.78);
        ctx.lineTo(w * 0.42, h * 0.78);
        ctx.lineTo(w * 0.46, h * 0.64);
        ctx.bezierCurveTo(w * 0.26, h * 0.66, w * 0.28, h * 0.46, w * 0.5, h * 0.28);
        ctx.fill();
    }, { width: 256, height: 256, transparent: false, roughness: 0.50, metalness: 0.02 });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.obsidian_silk;
        if (matByName.mat_hat_felt) matByName.mat_hat_felt.color.set(p.felt);
        if (matByName.mat_hat_ribbon) matByName.mat_hat_ribbon.color.set(p.ribbon);
        if (matByName.mat_hat_brass) matByName.mat_hat_brass.color.set(p.brass);
        if (matByName.mat_hat_leather) matByName.mat_hat_leather.color.set(p.leather);
        if (matByName.mat_hat_plume) matByName.mat_hat_plume.color.set(p.plume);
        if (matByName.mat_hat_velvet) matByName.mat_hat_velvet.color.set(p.velvet);
        if (matByName.mat_hat_card) matByName.mat_hat_card.color.set(p.card);
        if (matByName.mat_hat_core) {
            matByName.mat_hat_core.color.set(p.core);
            setDayEmissive(matByName.mat_hat_core, p.core, 0.25);
            setNightEmissive(matByName.mat_hat_core, p.core, 1.45);
        }
    });

    // 1. Primary Bell-Waisted Hollow-Bay Crown Shell (Watertight Lathe)
    const crownProfile = [
        [0, L.cavityTopY],
        [L.rInnerX * 0.90, L.cavityTopY],
        [L.rInnerX, L.cavityTopY - 0.012 * S],
        [L.rInnerX, 0.006 * S],
        [L.rInnerX + 0.005 * S, 0],
        [L.rOuterX, 0],
        [L.rOuterX * 0.988, L.crownH * 0.16],
        [L.rMidX, L.crownH * 0.44],
        [L.rOuterX * 0.995, L.crownH * 0.72],
        [L.rTopX, L.crownH - 0.007 * S],
        [L.rTopX - 0.005 * S, L.crownH],
        [L.rBayInnerX + 0.005 * S, L.crownH],
        [L.rBayInnerX, L.crownH - 0.008 * S],
        [L.rBayInnerX, L.bayFloorY + 0.008 * S],
        [L.rBayInnerX - 0.008 * S, L.bayFloorY],
        [0, L.bayFloorY]
    ];
    const crownMesh = markNamedPart(makeMesh(
        'crown_shell_outer',
        makeLatheProfile(crownProfile, L.radialSeg, [1, 1, L.ovalZ], 42),
        matFelt
    ));
    animGroup.add(crownMesh);

    // 2. Sculpted Rolled D'Orsay Brim + Grosgrain Edge Binding
    const brimProfile = [
        [L.rOuterX - 0.008 * S, 0.002 * S],
        [L.rOuterX + 0.018 * S, 0.000 * S],
        [L.rBrimX - 0.016 * S, 0.006 * S],
        [L.rBrimX, 0.018 * S],
        [L.rBrimX - 0.003 * S, 0.028 * S],
        [L.rBrimX - 0.012 * S, 0.025 * S],
        [L.rOuterX + 0.022 * S, 0.013 * S],
        [L.rOuterX - 0.006 * S, 0.016 * S],
        [L.rOuterX - 0.008 * S, 0.002 * S]
    ];
    const brimMesh = markNamedPart(makeMesh(
        'brim_body',
        makeLatheProfile(brimProfile, L.radialSeg, [1, 1, L.ovalZ], 40),
        matFelt
    ));
    animGroup.add(brimMesh);

    const brimEdgePts = [];
    for (let i = 0; i < L.tubeSeg; i++) {
        const a = (i / L.tubeSeg) * Math.PI * 2;
        const sideCurl = Math.cos(a) * Math.cos(a);
        brimEdgePts.push([
            Math.cos(a) * (L.rBrimX - 0.001 * S),
            0.023 * S + sideCurl * 0.005 * S,
            Math.sin(a) * (L.rBrimZ - 0.001 * S)
        ]);
    }
    const brimPiping = markNamedPart(makeMesh(
        'brim_edge_binding',
        makeTaperedTube(brimEdgePts, 0.0075 * S, L.tubeSeg, 8, { closed: true, profile: 'round' }),
        matRibbon
    ));
    animGroup.add(brimPiping);

    // 3. Recessed Inner Leather Sweatband & Velvet Bay Floor
    const sweatProfile = [
        [L.rInnerX - 0.008 * S, 0.004 * S],
        [L.rInnerX - 0.001 * S, 0.004 * S],
        [L.rInnerX - 0.001 * S, 0.036 * S],
        [L.rInnerX - 0.007 * S, 0.036 * S],
        [L.rInnerX - 0.008 * S, 0.004 * S]
    ];
    const sweatband = markNamedPart(makeMesh(
        'inner_sweatband',
        makeLatheProfile(sweatProfile, L.radialSeg, [1, 1, L.ovalZ], 35),
        matLeather
    ));
    animGroup.add(sweatband);

    const bayPad = makeMesh(
        'inner_bay_lining',
        makeLatheProfile([
            [0, L.bayFloorY + 0.001 * S],
            [L.rBayInnerX - 0.006 * S, L.bayFloorY + 0.001 * S],
            [L.rBayInnerX - 0.006 * S, L.bayFloorY + 0.012 * S],
            [0, L.bayFloorY + 0.013 * S]
        ], L.radialSeg, [1, 1, L.ovalZ], 35),
        matVelvet
    );
    animGroup.add(bayPad);

    // 4. Secret Compartment Core Emblem (core_pivot)
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.bayFloorY + 0.044 * S, 0], {
        role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0.006 * S, bobHz: 0.8 }
    }));
    const corePedestal = makeMesh(
        'secret_core_pedestal',
        makeLatheProfile([
            [0, -0.032 * S],
            [0.030 * S, -0.032 * S],
            [0.024 * S, -0.016 * S],
            [0.014 * S, -0.012 * S],
            [0, -0.012 * S]
        ], 16),
        matBrass
    );
    const coreGem = markNamedPart(makeMesh(
        'secret_core_gem',
        makeFaceted(new THREE.OctahedronGeometry(0.024 * S, 0)),
        matCore,
        false
    ));
    coreGem.position.set(0, 0.008 * S, 0);
    corePivot.add(corePedestal, coreGem);

    // 5. Hinged Crown Top Lid (lid_pivot at rear rim -Z, -X opens upward)
    const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.crownH, -L.rTopZ], {
        role: 'crown_lid', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-95, 0] }, defaultOpenRatio: openAmount
    }));
    const lidOffset = makeOffsetGroup(lidPivot, 'lid_offset', { rot: [-openAmount * 1.35, 0, 0] });

    const lidProfile = [
        [0, -0.010 * S],
        [L.rBayInnerX - 0.007 * S, -0.010 * S],
        [L.rBayInnerX - 0.006 * S, 0.002 * S],
        [L.rTopX + 0.003 * S, 0.002 * S],
        [L.rTopX + 0.004 * S, 0.011 * S],
        [L.rTopX - 0.004 * S, 0.017 * S],
        [L.rTopX * 0.55, 0.019 * S],
        [0, 0.020 * S]
    ];
    const lidMesh = markNamedPart(makeMesh(
        'crown_top_lid',
        makeLatheProfile(lidProfile, L.radialSeg, [1, 1, L.ovalZ], 38),
        matFelt
    ));
    lidMesh.position.set(0, 0, L.rTopZ);
    lidOffset.add(lidMesh);

    const lidRimPts = [];
    for (let i = 0; i < L.tubeSeg; i++) {
        const a = (i / L.tubeSeg) * Math.PI * 2;
        lidRimPts.push([
            Math.cos(a) * (L.rTopX + 0.002 * S),
            0.011 * S,
            L.rTopZ + Math.sin(a) * (L.rTopZ + 0.002 * S)
        ]);
    }
    const lidRimTrim = makeMesh(
        'crown_lid_rim_trim',
        makeTaperedTube(lidRimPts, 0.005 * S, L.tubeSeg, 6, { closed: true }),
        matRibbon
    );
    lidOffset.add(lidRimTrim);

    const lidHingeKnuckle = markNamedPart(makeMesh(
        'lid_hinge_knuckle',
        makeRoundedBox(0.044 * S, 0.018 * S, 0.020 * S, 0.005 * S, 2, 2.4),
        matBrass
    ));
    lidHingeKnuckle.position.set(0, L.crownH - 0.002 * S, -L.rTopZ - 0.003 * S);
    animGroup.add(lidHingeKnuckle);

    // 6. Grosgrain Hatband Sash, Brass Piping Cords & Rear Seam Welt
    const bandProfile = [
        [L.rOuterX - 0.002 * S, L.bandBotY],
        [L.rBandX, L.bandBotY],
        [L.rBandX * 0.992, L.bandMidY],
        [L.rBandX * 0.980, L.bandTopY],
        [L.rOuterX - 0.004 * S, L.bandTopY],
        [L.rOuterX - 0.002 * S, L.bandBotY]
    ];
    const hatbandMesh = markNamedPart(makeMesh(
        'hatband_sash',
        makeLatheProfile(bandProfile, L.radialSeg, [1, 1, L.ovalZ], 35),
        matRibbon
    ));
    animGroup.add(hatbandMesh);

    for (const [tag, yPos, rScale] of [['bot', L.bandBotY + 0.002 * S, 1.004], ['top', L.bandTopY - 0.002 * S, 0.986]]) {
        const pts = [];
        for (let i = 0; i < L.tubeSeg; i++) {
            const a = (i / L.tubeSeg) * Math.PI * 2;
            pts.push([Math.cos(a) * L.rBandX * rScale, yPos, Math.sin(a) * L.rBandZ * rScale]);
        }
        animGroup.add(makeMesh(`hatband_piping_${tag}`, makeTaperedTube(pts, 0.0042 * S, L.tubeSeg, 6, { closed: true }), matBrass));
    }

    const rearWelt = makeMesh(
        'rear_seam_welt',
        makeRoundedBox(0.014 * S, L.crownH * 0.84, 0.010 * S, 0.004 * S, 2, 2.3),
        matRibbon
    );
    rearWelt.position.set(0, L.crownH * 0.48, -L.rMidX * L.ovalZ - 0.003 * S);
    const rearStud = makeMesh(
        'rear_clasp_stud',
        makeRoundedBox(0.022 * S, 0.018 * S, 0.012 * S, 0.005 * S, 2, 2.4),
        matBrass
    );
    rearStud.position.set(0, L.bandMidY, -L.rBandZ - 0.004 * S);
    animGroup.add(rearWelt, rearStud);

    // 7. Front Brass Guild Medallion + Circular Decal (+Z)
    const crestBezel = markNamedPart(makeMesh(
        'front_crest_bezel',
        makeLatheProfile([
            [0, -0.006 * S],
            [0.026 * S, -0.006 * S],
            [0.028 * S, 0.004 * S],
            [0.023 * S, 0.008 * S],
            [0, 0.008 * S]
        ], 20),
        matBrass
    ));
    crestBezel.rotation.x = Math.PI * 0.5;
    crestBezel.position.set(0, L.bandMidY + 0.003 * S, L.rBandZ + 0.002 * S);
    animGroup.add(crestBezel);
    mountSurfaceDecal('front_crest_decal', crestBezel, decalCrestMat, [0.040 * S, 0.040 * S], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0035 * S, alignToNormal: true, parent: crestBezel
    });

    // 8. Asymmetric Left-Side (+X) Pleated Bow, Brass Buckle & Brooch Gem
    const bowHost = new THREE.Group();
    bowHost.name = 'side_bow_cluster';
    bowHost.position.set(L.rBandX + 0.004 * S, L.bandMidY, 0.018 * S);
    bowHost.rotation.y = 0.14;
    animGroup.add(bowHost);

    const bowKnot = markNamedPart(makeMesh('side_bow_knot', makeRoundedBox(0.018 * S, 0.036 * S, 0.024 * S, 0.006 * S, 2, 2.5), matRibbon));
    const bowLoopF = makeMesh('side_bow_loop_f', makeRoundedBox(0.014 * S, 0.046 * S, 0.038 * S, 0.006 * S, 2, 2.5), matRibbon);
    bowLoopF.position.set(-0.002 * S, 0, 0.028 * S);
    bowLoopF.rotation.y = -0.18;
    const bowLoopR = makeMesh('side_bow_loop_r', makeRoundedBox(0.014 * S, 0.046 * S, 0.038 * S, 0.006 * S, 2, 2.5), matRibbon);
    bowLoopR.position.set(-0.002 * S, 0, -0.028 * S);
    bowLoopR.rotation.y = 0.18;

    const bucklePts = [[-0.020 * S, -0.026 * S], [0.020 * S, -0.026 * S], [0.020 * S, 0.026 * S], [-0.020 * S, 0.026 * S]];
    const buckleHole = [[-0.011 * S, -0.017 * S], [0.011 * S, -0.017 * S], [0.011 * S, 0.017 * S], [-0.011 * S, 0.017 * S]];
    const buckleFrame = markNamedPart(makeMesh(
        'buckle_frame',
        makeBeveledExtrude(bucklePts, 0.010 * S, 0.003 * S, { axis: 'x', holes: [buckleHole], cornerRadius: 0.004 * S }),
        matBrass
    ));
    buckleFrame.position.set(0.008 * S, 0, 0);

    const buckleProng = makeMesh('buckle_prong', makeRoundedBox(0.006 * S, 0.006 * S, 0.024 * S, 0.002 * S, 2, 2.2), matBrass);
    buckleProng.position.set(0.012 * S, 0, 0.004 * S);

    const broochGem = makeMesh('brooch_gem_cabochon', makeFaceted(new THREE.OctahedronGeometry(0.010 * S, 0)), matCore, false);
    broochGem.position.set(0.014 * S, 0, 0);
    bowHost.add(bowKnot, bowLoopF, bowLoopR, buckleFrame, buckleProng, broochGem);

    // 9. Tucked Magician's Calling Card (+X/+Z Front-Left) & Right Brass Hatpin (-X)
    const cardMesh = markNamedPart(makeMesh(
        'tucked_calling_card',
        makeRoundedBox(0.044 * S, 0.064 * S, 0.004 * S, 0.0015 * S, 2, 2.2),
        matCard
    ));
    cardMesh.position.set(L.rBandX * 0.68, L.bandTopY + 0.016 * S, L.rBandZ * 0.74);
    cardMesh.rotation.set(-0.08, 0.72, -0.18);
    animGroup.add(cardMesh);
    mountSurfaceDecal('tucked_card_face', cardMesh, decalCardMat, [0.040 * S, 0.060 * S], {
        face: '+z', surfaceOffset: 0.0025 * S, alignToNormal: true, parent: cardMesh
    });

    const hatpinShaft = makeMesh(
        'hatpin_shaft',
        makeTaperedTube([[0, 0, -0.028 * S], [0, 0, 0.042 * S]], [0.0022 * S, 0.0032 * S], 8, 6),
        matBrass
    );
    hatpinShaft.position.set(-L.rBandX - 0.004 * S, L.bandMidY + 0.006 * S, 0.010 * S);
    hatpinShaft.rotation.set(0.10, -0.12, 0);
    const hatpinHead = makeMesh('hatpin_pearl_head', makeSmoothBlob(0.011 * S, { wSeg: 12, hSeg: 10, amp: 0.03 }), matPlume);
    hatpinHead.position.set(0, 0, 0.044 * S);
    hatpinShaft.add(hatpinHead);
    animGroup.add(hatpinShaft);

    // 10. Optional Skinned Sweeping Feather Plume (hasPlume structure knob)
    if (hasPlume) {
        const plumePivot = markNamedPart(makeBonePivot('crest_plume_pivot', animGroup, [L.rBandX + 0.006 * S, L.bandMidY + 0.008 * S, 0.012 * S], {
            role: 'plume_chain', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'z'],
            limitsDeg: { x: [-20, 25], z: [-25, 25] }
        }));
        const plumeSocket = makeMesh(
            'plume_clasp_socket',
            makeTaperedTube([[0, -0.010 * S, 0], [0.006 * S, 0.024 * S, -0.006 * S]], [0.008 * S, 0.006 * S], 8, 8),
            matBrass
        );
        plumePivot.add(plumeSocket);

        const plumePts = [
            [0, 0, 0],
            [0.018 * S, 0.075 * S, -0.022 * S],
            [0.036 * S, 0.155 * S, -0.068 * S],
            [0.022 * S, 0.215 * S, -0.128 * S]
        ];
        const plumeRig = makeSkinnedTube('plume_quill', plumePts, [0.0055 * S, 0.0042 * S, 0.0030 * S, 0.0016 * S], matPlume, {
            boneCount: 3, bonePrefix: 'plume_', parent: plumePivot, pinRoot: true, tubularSeg: 14, radialSeg: 6
        });

        const vaneMain = markNamedPart(makeMesh(
            'plume_vane_main',
            makeFeatherGeo(0.16 * S, 0.052 * S, 0.008 * S, { segL: 6, ringPts: 6, droop: 0.035 * S, curveX: 0.016 * S, side: 'l', style: 'plume_phoenix' }),
            matPlume
        ));
        vaneMain.rotation.set(-0.92, Math.PI + 0.18, 0.12);
        vaneMain.position.set(0.004 * S, 0.010 * S, 0);
        plumeRig.bones[1].add(vaneMain);

        const vaneAccent = makeMesh(
            'plume_vane_accent',
            makeFeatherGeo(0.11 * S, 0.036 * S, 0.007 * S, { segL: 5, ringPts: 6, droop: 0.022 * S, curveX: -0.010 * S, side: 'l', style: 'avian_organic' }),
            matRibbon
        );
        vaneAccent.rotation.set(-1.12, Math.PI + 0.06, -0.16);
        vaneAccent.position.set(-0.002 * S, 0.018 * S, 0.004 * S);
        plumeRig.bones[0].add(vaneAccent);
    }

    addSocket('attach_root', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'hat', hairOcclusion: 'none' });

    addCollider({
        name: 'col_hat_brim',
        type: 'box',
        parentNode: animGroup,
        center: [0, 0.014 * S, 0],
        halfExtents: [L.rBrimX, 0.016 * S, L.rBrimZ],
        layer: 'equipment'
    });
    addCollider({
        name: 'col_hat_crown',
        type: 'box',
        parentNode: animGroup,
        center: [0, L.crownH * 0.5 + 0.01 * S, 0],
        halfExtents: [L.rTopX, L.crownH * 0.5 + 0.01 * S, L.rTopZ],
        layer: 'equipment'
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