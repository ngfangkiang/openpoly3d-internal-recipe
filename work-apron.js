// Asset: work_apron | Pack: wearables_accessory_pack | OpenPoly3D V1.0 Recipe
// Artisan Work Apron with contoured bib, skinned lower skirt, hinged chest pocket flap,
// torso-conformed leather harness straps, brass hardware, and asymmetric workshop tool kit.

export const meta = {
    id: 'work_apron',
    name: 'Artisan Work Apron',
    pack: 'wearables_accessory_pack',
    archetype: 'wearable_accessory',
    rigClass: 'hinge_mechanism',
    pivot: 'attach-point',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.42, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_torso', 'openable_pocket', 'tool_holster'],
    sceneTags: ['apron', 'wearable', 'craftsman', 'workshop', 'blacksmith', 'carpenter'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 35, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'forge_leather', options: ['forge_leather', 'canvas_carpenter', 'atelier_denim'] },
        strapMode: { type: 'select', group: 'structure', default: 'worn', options: ['worn', 'tucked'] },
        fitClearance: { type: 'number', group: 'proportion', default: 1.0, min: 0.9, max: 1.2, step: 0.05 },
        hasToolKit: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Forge Leather Hero', values: { colorway: 'forge_leather', strapMode: 'worn', fitClearance: 1.0, hasToolKit: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Tucked Canvas Min', values: { colorway: 'canvas_carpenter', strapMode: 'tucked', fitClearance: 0.9, hasToolKit: false, openAmount: 0.0, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Atelier Denim Grand', values: { colorway: 'atelier_denim', strapMode: 'worn', fitClearance: 1.15, hasToolKit: true, openAmount: 0.6, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Night Workshop Lamp', values: { colorway: 'forge_leather', strapMode: 'worn', fitClearance: 1.05, hasToolKit: true, openAmount: 0.4, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Tucked Open Pocket', values: { colorway: 'canvas_carpenter', strapMode: 'tucked', fitClearance: 1.0, hasToolKit: true, openAmount: 0.8, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['artisan_leather_gloves', 'blacksmith_goggles', 'craftsman_tool_belt', 'workshop_pegboard'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, strictLayout,
        makeMat, makeMesh, makeGroup, makeOffsetGroup, mountPivotAtLocal, registerJoint,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeSubdividedSheet,
        makeCanvasDecal, mountSurfaceDecal, bindAutoSkinByAxis,
        inferEquipmentRoleProfile, evalWearableClearance, makeTorsoConformedStrap,
        registerStyleUpdater, markNamedPart, addSocket, addCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['forge_leather', 'canvas_carpenter', 'atelier_denim'], 'forge_leather');
    const strapMode = pick(options.strapMode, ['worn', 'tucked'], 'worn');
    const fitClearance = clamp(options.fitClearance, 0.9, 1.2, 1.0);
    const hasToolKit = options.hasToolKit !== undefined ? Boolean(options.hasToolKit) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, strapMode, fitClearance, hasToolKit, openAmount, nightMode, scale: S });

    const PALETTES = {
        forge_leather: { body: '#8C532D', trim: '#4E2F1B', lining: '#E8D8BE', metal: '#D4A24C', rag: '#C93B4B', glow: '#FF9E2C' },
        canvas_carpenter: { body: '#B59461', trim: '#6E4726', lining: '#F2E7D3', metal: '#B8C4D0', rag: '#3B8C5A', glow: '#FF9E2C' },
        atelier_denim: { body: '#34527A', trim: '#9C6B3F', lining: '#DDE6F0', metal: '#D4A24C', rag: '#C93B4B', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.forge_leather;

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const clr = evalWearableClearance('backpack', {
        fitClearance,
        buildWidth: roleProfile.hostBuildWidth,
        pauldronsTier: roleProfile.recommendedPauldronsTier
    });

    const L = strictLayout({
        S,
        mountZ: Math.max(0.022 * S, (clr.backClearZ || 0.026) * S),
        torsoHalfW: (clr.torsoHalfW || 0.19) * S,
        torsoDepth: (clr.torsoDepth || 0.14) * S,
        bibTopW: 0.22 * S * fitClearance,
        bibH: 0.24 * S,
        bibThick: 0.020 * S,
        waistW: 0.36 * S * fitClearance,
        waistH: 0.056 * S,
        waistThick: 0.026 * S,
        skirtH: 0.35 * S,
        skirtThick: 0.016 * S,
        bibTopY: 0.15 * S,
        pivotY: 0.13 * S,
        pocketW: 0.125 * S,
        pocketH: 0.095 * S,
        pocketD: 0.026 * S,
        rRivet: 0.0085 * S,
        rRing: 0.016 * S,
        rTubeRing: 0.0042 * S,
        rMalletHead: 0.024 * S,
        rPencil: 0.0055 * S,
        rLamp: 0.017 * S
    });

    const matBody = makeMat('mat_apron_body', 'primary_surface', {
        color: pal.body, roughness: 0.76, metalness: 0.03, microKind: 'cloth_fold', weathering: 'subtle'
    });
    const matTrim = makeMat('mat_apron_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.68, metalness: 0.04, microKind: 'leather', weathering: 'subtle'
    });
    const matLining = makeMat('mat_apron_lining', 'cloth_accent', {
        color: pal.lining, roughness: 0.88, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matRag = makeMat('mat_apron_rag', 'cloth_accent', {
        color: pal.rag, roughness: 0.85, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matMetal = makeMat('mat_apron_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
    });
    const matWood = makeMat('mat_apron_wood', 'wood_natural', {
        color: '#9C6B3F', roughness: 0.72, metalness: 0.02, microKind: 'wood'
    });
    const matGlass = makeMat('mat_apron_lamp_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.12, metalness: 0.12,
        transparent: true, opacity: 0.44, depthWrite: false, side: THREE.FrontSide
    });
    const matLampCore = makeMat('mat_apron_lamp_core', 'emissive_core', {
        color: pal.glow, roughness: 0.14, metalness: 0.10,
        emissive: pal.glow, emissiveIntensity: nightMode ? 1.5 : 0.22,
        dayEmissive: pal.glow, dayEmissiveIntensity: 0.22,
        nightEmissive: pal.glow, nightEmissiveIntensity: 1.5, nightUseAccent: true
    });

    const matBadge = makeCanvasDecal('mat_apron_badge', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const r = w * 0.46;
        ctx.fillStyle = '#4A2C18';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = w * 0.055;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.86, 0, Math.PI * 2);
        ctx.stroke();
        ctx.strokeStyle = '#FFF6E5';
        ctx.lineWidth = w * 0.045;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(cx - r * 0.34, cy - r * 0.24);
        ctx.lineTo(cx + r * 0.34, cy + r * 0.26);
        ctx.moveTo(cx + r * 0.34, cy - r * 0.24);
        ctx.lineTo(cx - r * 0.34, cy + r * 0.26);
        ctx.stroke();
        ctx.fillStyle = '#D4A24C';
        ctx.fillRect(cx - r * 0.44, cy - r * 0.36, r * 0.28, r * 0.16);
        ctx.fillStyle = '#FFF6E5';
        ctx.font = `bold ${Math.round(w * 0.13)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('GUILD', cx, cy + r * 0.52, w * 0.58);
    }, { size: 256, clipCircle: true, roughness: 0.58, metalness: 0.12 });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.forge_leather;
        if (matByName.mat_apron_body) matByName.mat_apron_body.color.set(p.body);
        if (matByName.mat_apron_trim) matByName.mat_apron_trim.color.set(p.trim);
        if (matByName.mat_apron_lining) matByName.mat_apron_lining.color.set(p.lining);
        if (matByName.mat_apron_rag) matByName.mat_apron_rag.color.set(p.rag);
        if (matByName.mat_apron_metal) matByName.mat_apron_metal.color.set(p.metal);
        if (matByName.mat_apron_lamp_core) {
            matByName.mat_apron_lamp_core.color.set(p.glow);
            setDayEmissive(matByName.mat_apron_lamp_core, p.glow, 0.22);
            setNightEmissive(matByName.mat_apron_lamp_core, p.glow, 1.5);
        }
    });

    const packSwayPivot = markNamedPart(mountPivotAtLocal('pack_sway_pivot', animGroup, [0, L.pivotY, L.mountZ], {
        role: 'pack_sway', kind: 'rigid_pivot', order: 'XYZ',
        axes: ['x', 'z'], limitsDeg: { x: [-4, 14], z: [-5, 5] }
    }));

    const bibCenterY = -L.bibH * 0.5 + 0.02 * S;
    const bibCenterZ = L.bibThick * 0.5;
    const waistLocalY = bibCenterY - L.bibH * 0.5 + 0.012 * S;
    const bibFrontZ = L.bibThick;

    const bibPts = [
        [-L.bibTopW * 0.5, L.bibH * 0.5],
        [L.bibTopW * 0.5, L.bibH * 0.5],
        [L.bibTopW * 0.52, L.bibH * 0.14],
        [L.waistW * 0.48, -L.bibH * 0.24],
        [L.waistW * 0.5, -L.bibH * 0.5],
        [-L.waistW * 0.5, -L.bibH * 0.5],
        [-L.waistW * 0.48, -L.bibH * 0.24],
        [-L.bibTopW * 0.52, L.bibH * 0.14]
    ];
    const bibMesh = markNamedPart(makeMesh('apron_bib_body', makeBeveledExtrude(bibPts, L.bibThick, 0.005 * S, {
        axis: 'z', cornerRadius: 0.020 * S, cornerSegments: 4, bevelSegments: 2, smoothBevel: true
    }), matBody));
    bibMesh.position.set(0, bibCenterY, bibCenterZ);
    packSwayPivot.add(bibMesh);

    const liningPts = [
        [-L.bibTopW * 0.43, L.bibH * 0.44],
        [L.bibTopW * 0.43, L.bibH * 0.44],
        [L.waistW * 0.43, -L.bibH * 0.44],
        [-L.waistW * 0.43, -L.bibH * 0.44]
    ];
    const bibLining = makeMesh('apron_bib_lining', makeBeveledExtrude(liningPts, 0.008 * S, 0.002 * S, {
        axis: 'z', cornerRadius: 0.014 * S, bevelSegments: 1
    }), matLining);
    bibLining.position.set(0, bibCenterY, -0.002 * S);
    packSwayPivot.add(bibLining);

    const topTrimBar = makeMesh('apron_bib_top_trim', makeRoundedBox(L.bibTopW * 0.94, 0.022 * S, L.bibThick + 0.008 * S, 0.006 * S, 2, 2.4), matTrim);
    topTrimBar.position.set(0, bibCenterY + L.bibH * 0.5 - 0.012 * S, bibCenterZ + 0.002 * S);
    packSwayPivot.add(topTrimBar);

    const waistBand = markNamedPart(makeMesh('apron_waist_belt', makeRoundedBox(L.waistW * 1.03, L.waistH, L.waistThick, 0.009 * S, 2, 2.5), matTrim));
    waistBand.position.set(0, waistLocalY, bibCenterZ + 0.005 * S);
    packSwayPivot.add(waistBand);

    const buckleGroup = makeGroup('waist_buckle_group');
    buckleGroup.position.set(0, waistLocalY, bibCenterZ + L.waistThick * 0.5 + 0.006 * S);
    const buckleFrame = markNamedPart(makeMesh('waist_buckle_frame', makeRecessedPanel(0.056 * S, 0.048 * S, 0.016 * S, 0.011 * S, 0.010 * S, 0.003 * S, { upAxis: '+z' }), matMetal));
    const buckleProng = makeMesh('waist_buckle_prong', makeRoundedBox(0.026 * S, 0.007 * S, 0.008 * S, 0.002 * S, 1, 2.2), matMetal);
    buckleProng.position.set(0.004 * S, 0, 0.005 * S);
    const buckleKeeper = makeMesh('waist_buckle_keeper', makeRoundedBox(0.018 * S, L.waistH * 1.06, 0.014 * S, 0.004 * S, 2, 2.3), matTrim);
    buckleKeeper.position.set(0.044 * S, 0, -0.002 * S);
    buckleGroup.add(buckleFrame, buckleProng, buckleKeeper);
    packSwayPivot.add(buckleGroup);

    const rivetGeo = makeLatheProfile([[0, 0], [L.rRivet, 0], [L.rRivet, 0.003 * S], [L.rRivet * 0.72, 0.007 * S], [0, 0.008 * S]], 10);
    rivetGeo.rotateX(Math.PI * 0.5);
    const bibRivetCoords = [
        [-L.bibTopW * 0.39, bibCenterY + L.bibH * 0.5 - 0.016 * S, bibFrontZ + 0.005 * S],
        [L.bibTopW * 0.39, bibCenterY + L.bibH * 0.5 - 0.016 * S, bibFrontZ + 0.005 * S],
        [-L.waistW * 0.44, waistLocalY, bibCenterZ + L.waistThick * 0.5 + 0.004 * S],
        [L.waistW * 0.44, waistLocalY, bibCenterZ + L.waistThick * 0.5 + 0.004 * S]
    ];
    for (const [idx, pt] of bibRivetCoords.entries()) {
        const rv = makeMesh(`apron_rivet_${idx + 1}`, rivetGeo, matMetal);
        rv.position.set(pt[0], pt[1], pt[2]);
        packSwayPivot.add(rv);
    }

    const chestPocketY = bibCenterY + 0.006 * S;
    const chestPocketZ = bibFrontZ + L.pocketD * 0.5 - 0.004 * S;
    const chestPocket = markNamedPart(makeMesh('chest_utility_pocket', makeRecessedPanel(
        L.pocketW, L.pocketH, L.pocketD, 0.014 * S, 0.014 * S, 0.004 * S, { upAxis: '+z' }
    ), matTrim));
    chestPocket.position.set(-0.012 * S, chestPocketY, chestPocketZ);
    packSwayPivot.add(chestPocket);

    const pocketCard = makeMesh('chest_pocket_notebook', makeRoundedBox(L.pocketW * 0.66, L.pocketH * 0.68, 0.008 * S, 0.002 * S, 1, 2.2), matLining);
    pocketCard.position.set(-0.012 * S, chestPocketY + 0.004 * S, chestPocketZ + 0.002 * S);
    packSwayPivot.add(pocketCard);

    const flapHingeY = chestPocketY + L.pocketH * 0.5 + 0.004 * S;
    const flapHingeZ = bibFrontZ + L.pocketD - 0.004 * S;
    const flapLidPivot = markNamedPart(mountPivotAtLocal('flap_lid_pivot', packSwayPivot, [-0.012 * S, flapHingeY, flapHingeZ], {
        role: 'pocket_flap', kind: 'rigid_pivot', order: 'XYZ',
        axes: ['x'], limitsDeg: { x: [-105, 0] }, defaultOpenRatio: openAmount
    }));
    const flapOffset = makeOffsetGroup(flapLidPivot, 'flap_lid_offset', { rot: [-openAmount * 1.65, 0, 0] });

    const flapH = 0.068 * S;
    const flapPts = [
        [-L.pocketW * 0.52, 0],
        [L.pocketW * 0.52, 0],
        [L.pocketW * 0.48, -flapH * 0.68],
        [0, -flapH],
        [-L.pocketW * 0.48, -flapH * 0.68]
    ];
    const flapMesh = markNamedPart(makeMesh('chest_pocket_flap', makeBeveledExtrude(flapPts, 0.010 * S, 0.003 * S, {
        axis: 'z', cornerRadius: 0.010 * S, bevelSegments: 2, smoothBevel: true
    }), matTrim));
    flapMesh.position.set(0, 0, 0.004 * S);
    flapOffset.add(flapMesh);

    const flapSnap = makeMesh('chest_flap_snap', rivetGeo, matMetal);
    flapSnap.position.set(0, -flapH * 0.78, 0.009 * S);
    flapOffset.add(flapSnap);

    mountSurfaceDecal('apron_guild_badge', flapMesh, matBadge, [0.044 * S, 0.044 * S], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto',
        offsetUV: [0, 0.010 * S], parent: flapOffset
    });

    const apronSkirtPivot = markNamedPart(mountPivotAtLocal('apron_skirt_pivot', packSwayPivot, [0, waistLocalY - 0.008 * S, bibCenterZ], {
        role: 'apron_skirt', kind: 'rigid_pivot', order: 'XYZ',
        axes: ['x', 'z'], limitsDeg: { x: [-8, 35], z: [-10, 10] }
    }));
    const skirtGeo = makeSubdividedSheet(L.waistW * 1.02, L.skirtH, L.skirtThick, {
        segX: 8, segY: 8, topWidthRatio: 0.96, bottomWidthRatio: 1.14,
        curveZ: 0.022 * S, wrapCurvX: 1.05, pleatAmp: 0.006 * S, pleatCount: 3, centered: false
    });
    const skirtRig = bindAutoSkinByAxis('apron_skirt_mesh', skirtGeo, matBody, {
        boneCount: 3, bonePrefix: 'skirt', axis: 'y', invert: true, pinRoot: true, parent: apronSkirtPivot
    });
    skirtRig.mesh.receiveShadow = false;
    for (const bone of skirtRig.bones) {
        registerJoint(bone, {
            role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ',
            axes: ['x', 'z'], limitsDeg: { x: [-10, 42], z: [-14, 14] }
        });
    }

    const hemTrim = makeMesh('apron_skirt_hem_trim', makeRoundedBox(L.waistW * 1.10, 0.024 * S, 0.018 * S, 0.005 * S, 2, 2.3), matTrim);
    hemTrim.position.set(0, skirtRig.tipLocalPos[1] + 0.012 * S, 0.004 * S);
    skirtRig.tipBone.add(hemTrim);

    const lowPocketW = 0.135 * S * fitClearance;
    const lowPocketH = 0.125 * S;
    const lowPocketD = 0.032 * S;
    const lowPocketY = waistLocalY - 0.095 * S;
    const lowPocketZ = bibFrontZ + lowPocketD * 0.5 - 0.004 * S;
    for (const [side, sgn] of [['l', 1], ['r', -1]]) {
        const px = sgn * L.waistW * 0.27;
        const pMesh = markNamedPart(makeMesh(`waist_tool_pocket_${side}`, makeRecessedPanel(
            lowPocketW, lowPocketH, lowPocketD, 0.014 * S, 0.016 * S, 0.004 * S, { upAxis: '+y' }
        ), matTrim));
        pMesh.position.set(px, lowPocketY, lowPocketZ);
        pMesh.rotation.y = -sgn * 0.14;
        packSwayPivot.add(pMesh);

        const welt = makeMesh(`waist_pocket_welt_${side}`, makeRoundedBox(lowPocketW * 1.04, 0.016 * S, lowPocketD * 0.42, 0.004 * S, 2, 2.3), matBody);
        welt.position.set(px, lowPocketY + lowPocketH * 0.5 - 0.004 * S, lowPocketZ + lowPocketD * 0.34);
        welt.rotation.y = -sgn * 0.14;
        packSwayPivot.add(welt);

        for (const rSgn of [-1, 1]) {
            const pr = makeMesh(`waist_pocket_rivet_${side}_${rSgn > 0 ? 'a' : 'b'}`, rivetGeo, matMetal);
            pr.position.set(px + rSgn * lowPocketW * 0.40, lowPocketY + lowPocketH * 0.42, lowPocketZ + lowPocketD * 0.5 + 0.003 * S);
            packSwayPivot.add(pr);
        }
    }

    const dRingGeo = new THREE.TorusGeometry(L.rRing, L.rTubeRing, 8, 16);
    const waistWorldY = L.pivotY + waistLocalY;
    const bibTopWorldY = L.pivotY + bibCenterY + L.bibH * 0.5 - 0.016 * S;
    for (const [side, sgn] of [['l', 1], ['r', -1]]) {
        const topRing = markNamedPart(makeMesh(`shoulder_dring_${side}`, dRingGeo, matMetal));
        topRing.position.set(sgn * L.bibTopW * 0.39, bibTopWorldY + 0.012 * S, L.mountZ + bibCenterZ);
        animGroup.add(topRing);

        const waistRing = markNamedPart(makeMesh(`waist_dring_${side}`, dRingGeo, matMetal));
        waistRing.position.set(sgn * L.waistW * 0.49, waistWorldY, L.mountZ + bibCenterZ);
        waistRing.rotation.y = Math.PI * 0.5;
        animGroup.add(waistRing);
    }

    const strapAnchorZ = L.mountZ + bibCenterZ;
    if (strapMode === 'worn') {
        for (const [side, sgn] of [['l', 1], ['r', -1]]) {
            const startAnchor = [sgn * L.bibTopW * 0.39, bibTopWorldY + 0.014 * S, strapAnchorZ];
            const endAnchor = [sgn * L.waistW * 0.47, waistWorldY, strapAnchorZ - 0.004 * S];
            const strapGeo = makeTorsoConformedStrap(clr, startAnchor, endAnchor, {
                mode: 'over_shoulder',
                strapWidth: 0.032 * S,
                strapThick: 0.008 * S,
                clearance: 0.014 * S,
                zeroOrigin: false
            });
            const strapMesh = markNamedPart(makeMesh(`shoulder_harness_strap_${side}`, strapGeo, matTrim));
            animGroup.add(strapMesh);

            const waistBackZ = -L.torsoDepth * 1.42;
            const waistTiePts = [
                [sgn * L.waistW * 0.48, waistWorldY, strapAnchorZ],
                [sgn * (L.torsoHalfW * 1.12), waistWorldY, -L.torsoDepth * 0.35],
                [sgn * (L.torsoHalfW * 0.85), waistWorldY, waistBackZ * 0.82],
                [0, waistWorldY, waistBackZ]
            ];
            const waistTie = makeMesh(`waist_wrap_strap_${side}`, makeTaperedTube(waistTiePts, [0.015 * S, 0.015 * S, 0.014 * S, 0.014 * S], 14, 6, {
                profile: 'strap', aspect: 0.32, normalHint: [0, 1, 0]
            }), matTrim);
            animGroup.add(waistTie);
        }

        const rearCinchZ = -L.torsoDepth * 1.42;
        const rearCinch = markNamedPart(makeMesh('rear_waist_cinch_buckle', makeRoundedBox(0.056 * S, 0.042 * S, 0.018 * S, 0.005 * S, 2, 2.4), matMetal));
        rearCinch.position.set(0, waistWorldY, rearCinchZ - 0.004 * S);
        animGroup.add(rearCinch);

        for (const [side, sgn] of [['l', 1], ['r', -1]]) {
            const tailPts = [
                [sgn * 0.012 * S, waistWorldY - 0.006 * S, rearCinchZ - 0.006 * S],
                [sgn * 0.045 * S, waistWorldY - 0.085 * S, rearCinchZ - 0.024 * S],
                [sgn * 0.062 * S, waistWorldY - 0.165 * S, rearCinchZ - 0.018 * S]
            ];
            const tailStrap = makeMesh(`rear_tie_tail_${side}`, makeTaperedTube(tailPts, [0.013 * S, 0.012 * S, 0.009 * S], 10, 6, {
                profile: 'strap', aspect: 0.30, normalHint: [0, 0, -1]
            }), matTrim);
            animGroup.add(tailStrap);
        }
    } else {
        const neckLoopPts = [
            [-L.bibTopW * 0.39, bibTopWorldY + 0.014 * S, strapAnchorZ],
            [-L.bibTopW * 0.34, bibTopWorldY + 0.085 * S, strapAnchorZ - 0.028 * S],
            [0, bibTopWorldY + 0.115 * S, strapAnchorZ - 0.036 * S],
            [L.bibTopW * 0.34, bibTopWorldY + 0.085 * S, strapAnchorZ - 0.028 * S],
            [L.bibTopW * 0.39, bibTopWorldY + 0.014 * S, strapAnchorZ]
        ];
        const neckLoop = markNamedPart(makeMesh('tucked_neck_loop', makeTaperedTube(neckLoopPts, [0.014 * S, 0.014 * S, 0.014 * S, 0.014 * S, 0.014 * S], 16, 6, {
            profile: 'strap', aspect: 0.32, normalHint: [0, 0, 1]
        }), matTrim));
        animGroup.add(neckLoop);

        for (const [side, sgn] of [['l', 1], ['r', -1]]) {
            const tuckedPts = [
                [sgn * L.waistW * 0.48, waistWorldY, strapAnchorZ],
                [sgn * (L.waistW * 0.48 + 0.016 * S), waistWorldY - 0.025 * S, strapAnchorZ - 0.030 * S],
                [sgn * (L.waistW * 0.36), waistWorldY - 0.055 * S, strapAnchorZ - 0.032 * S]
            ];
            const tuckedTab = makeMesh(`tucked_waist_tab_${side}`, makeTaperedTube(tuckedPts, [0.014 * S, 0.013 * S, 0.011 * S], 10, 6, {
                profile: 'strap', aspect: 0.32, normalHint: [0, 0, 1]
            }), matTrim);
            animGroup.add(tuckedTab);
        }
    }

    if (hasToolKit) {
        const malletGroup = markNamedPart(makeGroup('artisan_mallet_group'));
        malletGroup.position.set(-L.waistW * 0.28, lowPocketY + lowPocketH * 0.46, lowPocketZ + 0.002 * S);
        malletGroup.rotation.set(0.08, 0.14, 0.18 + (rand() - 0.5) * 0.06);
        const handleGeo = makeLatheProfile([
            [0, -0.095 * S], [0.011 * S, -0.090 * S], [0.009 * S, -0.020 * S],
            [0.012 * S, 0.045 * S], [0.010 * S, 0.075 * S], [0, 0.078 * S]
        ], 10);
        const malletHandle = makeMesh('mallet_wood_handle', handleGeo, matWood);
        const malletHead = makeMesh('mallet_brass_head', makeRoundedBox(0.092 * S, L.rMalletHead * 1.9, L.rMalletHead * 1.9, 0.008 * S, 2, 2.5), matWood);
        malletHead.position.set(0, 0.065 * S, 0);
        for (const [capIdx, cSgn] of [-1, 1].entries()) {
            const cap = makeMesh(`mallet_ferrule_${capIdx + 1}`, makeRoundedBox(0.014 * S, L.rMalletHead * 1.98, L.rMalletHead * 1.98, 0.005 * S, 2, 2.4), matMetal);
            cap.position.set(cSgn * 0.042 * S, 0.065 * S, 0);
            malletGroup.add(cap);
        }
        malletGroup.add(malletHandle, malletHead);
        packSwayPivot.add(malletGroup);

        const ragLoop = makeMesh('waist_rag_loop', dRingGeo, matMetal);
        ragLoop.position.set(L.waistW * 0.42, waistLocalY - 0.032 * S, bibFrontZ + 0.012 * S);
        packSwayPivot.add(ragLoop);

        const ragPts = [
            [L.waistW * 0.42, waistLocalY - 0.038 * S, bibFrontZ + 0.014 * S],
            [L.waistW * 0.43, waistLocalY - 0.115 * S, bibFrontZ + 0.022 * S],
            [L.waistW * 0.40, waistLocalY - 0.215 * S, bibFrontZ + 0.016 * S]
        ];
        const ragMesh = markNamedPart(makeMesh('workshop_towel_rag', makeTaperedTube(ragPts, [0.014 * S, 0.026 * S, 0.032 * S], 12, 8, {
            profile: 'ribbon', aspect: 0.42, normalHint: [0, 0, 1]
        }), matRag));
        packSwayPivot.add(ragMesh);

        const penSlotX = L.bibTopW * 0.28;
        const penSlotY = chestPocketY + 0.008 * S;
        const penSlot = makeMesh('chest_pencil_sleeve', makeRoundedBox(0.036 * S, 0.068 * S, 0.016 * S, 0.005 * S, 2, 2.3), matTrim);
        penSlot.position.set(penSlotX, penSlotY, bibFrontZ + 0.006 * S);
        packSwayPivot.add(penSlot);

        const pencilGeo = makeLatheProfile([
            [0, -0.055 * S], [L.rPencil, -0.052 * S], [L.rPencil, 0.048 * S], [0, 0.066 * S]
        ], 6);
        const pencilMesh = markNamedPart(makeMesh('carpenter_pencil', pencilGeo, matWood));
        pencilMesh.position.set(penSlotX - 0.006 * S, penSlotY + 0.024 * S, bibFrontZ + 0.011 * S);
        pencilMesh.rotation.z = -0.08 + (rand() - 0.5) * 0.04;
        packSwayPivot.add(pencilMesh);

        const rulerMesh = makeMesh('brass_pocket_ruler', makeRoundedBox(0.014 * S, 0.105 * S, 0.004 * S, 0.0015 * S, 1, 2.2), matMetal);
        rulerMesh.position.set(penSlotX + 0.009 * S, penSlotY + 0.026 * S, bibFrontZ + 0.011 * S);
        rulerMesh.rotation.z = 0.05;
        packSwayPivot.add(rulerMesh);

        const lampGroup = markNamedPart(makeGroup('bib_clip_lamp_group'));
        lampGroup.position.set(-L.bibTopW * 0.34, bibCenterY + L.bibH * 0.36, bibFrontZ + 0.012 * S);
        const lampBody = makeMesh('clip_lamp_housing', makeRoundedBox(L.rLamp * 2.1, L.rLamp * 2.1, 0.026 * S, 0.007 * S, 2, 2.5), matMetal);
        const lampBezel = makeMesh('clip_lamp_bezel', makeLatheProfile([
            [0, 0], [L.rLamp * 0.92, 0], [L.rLamp * 0.92, 0.010 * S], [L.rLamp * 0.72, 0.012 * S], [0, 0.012 * S]
        ], 14), matTrim);
        lampBezel.rotation.x = Math.PI * 0.5;
        lampBezel.position.set(0, 0, 0.010 * S);
        const lampCore = makeMesh('clip_lamp_filament', new THREE.SphereGeometry(L.rLamp * 0.52, 12, 10), matLampCore, false);
        lampCore.position.set(0, 0, 0.014 * S);
        const lampLens = makeMesh('clip_lamp_lens', new THREE.SphereGeometry(L.rLamp * 0.68, 12, 10), matGlass, false);
        lampLens.scale.set(1, 1, 0.55);
        lampLens.position.set(0, 0, 0.016 * S);
        lampGroup.add(lampBody, lampBezel, lampCore, lampLens);
        packSwayPivot.add(lampGroup);
    }

    addSocket('attach_root', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'backpack' });
    addSocket('belt_pouch_l', packSwayPivot, [L.waistW * 0.27, lowPocketY + 0.02 * S, lowPocketZ + 0.018 * S], [0, 0, 0], { accepts: ['tool', 'prop_small', 'pickup'] });
    addSocket('hip_holster_r', packSwayPivot, [-L.waistW * 0.27, lowPocketY + 0.02 * S, lowPocketZ + 0.018 * S], [0, 0, 0], { accepts: ['tool', 'prop_small'] });

    addCollider({
        name: 'col_apron_bib', type: 'box', parentNode: packSwayPivot,
        center: [0, bibCenterY, bibCenterZ + 0.012 * S],
        halfExtents: [L.waistW * 0.52, L.bibH * 0.54, 0.036 * S], layer: 'equipment'
    });
    addCollider({
        name: 'col_apron_skirt', type: 'box', parentNode: apronSkirtPivot,
        center: [0, -L.skirtH * 0.5, 0.012 * S],
        halfExtents: [L.waistW * 0.54, L.skirtH * 0.52, 0.032 * S], layer: 'equipment'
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