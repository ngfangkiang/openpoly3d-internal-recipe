// Asset: thornmail_spiked_vest | Pack: wearables_accessory_pack | OpenPoly3D V1.0 Recipe
// Archetype: wearable_accessory | Rig: hinge_mechanism | Pivot: attach-point (locked)

export const meta = {
    id: 'thornmail_spiked_vest',
    name: 'Thornmail Spiked Vest',
    pack: 'wearables_accessory_pack',
    archetype: 'wearable_accessory',
    rigClass: 'hinge_mechanism',
    pivot: 'attach-point',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.45, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_torso', 'hinged_pauldrons', 'reactive_thorns'],
    sceneTags: ['armor', 'vest', 'thornmail', 'spiked', 'wearable', 'fantasy', 'paladin_knight'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 35, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'iron_bramble', options: ['iron_bramble', 'gilded_rose', 'frost_briar'] },
        pauldronsTier: { type: 'number', group: 'proportion', default: 2, min: 1, max: 3, step: 1 },
        hasSpikedPauldrons: { type: 'boolean', group: 'structure', default: true },
        spikeRows: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Iron Bramble Hero',
            values: { colorway: 'iron_bramble', pauldronsTier: 2, hasSpikedPauldrons: true, spikeRows: 2, openAmount: 0.0, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Light Briar Jerkin',
            values: { colorway: 'iron_bramble', pauldronsTier: 1, hasSpikedPauldrons: false, spikeRows: 1, openAmount: 0.0, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Gilded Rose Juggernaut',
            values: { colorway: 'gilded_rose', pauldronsTier: 3, hasSpikedPauldrons: true, spikeRows: 3, openAmount: 0.2, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Frost Briar Flared',
            values: { colorway: 'frost_briar', pauldronsTier: 2, hasSpikedPauldrons: true, spikeRows: 3, openAmount: 0.6, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Gilded Sleeveless Vest',
            values: { colorway: 'gilded_rose', pauldronsTier: 1, hasSpikedPauldrons: false, spikeRows: 2, openAmount: 0.4, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['thornmail_barbed_gauntlets', 'briar_knight_helm', 'thorned_kite_shield', 'iron_rose_pauldrons'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, strictLayout,
        makeGroup, makeMat, makeMesh, makeOffsetGroup, mountPivotAtLocal,
        makeRoundedBox, makeCurvedPatch, makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
        createHumanoidTorsoSpec, makeConformedGarmentShell, makeTorsoConformedStrap,
        inferEquipmentRoleProfile, evalWearableClearance,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart, addSocket, addCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['iron_bramble', 'gilded_rose', 'frost_briar'], 'iron_bramble');
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 2);
    const hasSpikedPauldrons = options.hasSpikedPauldrons !== undefined ? Boolean(options.hasSpikedPauldrons) : true;
    const spikeRows = clampInt(options.spikeRows, 1, 3, 2);
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, pauldronsTier, hasSpikedPauldrons, spikeRows, openAmount, nightMode, scale: S });

    const PALETTES = {
        iron_bramble: { plate: '#3A414A', leather: '#5A3A22', spike: '#B8C4D0', cloth: '#6E2B38', core: '#FF9E2C', decalBg: '#2B3038' },
        gilded_rose: { plate: '#52433A', leather: '#4A2A22', spike: '#D4A24C', cloth: '#C93B4B', core: '#FF3B6B', decalBg: '#3D2622' },
        frost_briar: { plate: '#4A5C70', leather: '#333D4B', spike: '#DCE8F5', cloth: '#2F6FD6', core: '#00E5FF', decalBg: '#243447' }
    };
    const pal = PALETTES[colorway] || PALETTES.iron_bramble;

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const clr = evalWearableClearance('cape_gear', { pauldronsTier, buildWidth: roleProfile.hostBuildWidth, fitClearance: 1.0 });

    const torsoH = 0.56 * S;
    const buildW = Math.max(1.0, roleProfile.hostBuildWidth) * (0.94 + pauldronsTier * 0.06);
    const L = strictLayout({
        S,
        torsoH,
        halfH: torsoH * 0.5,
        buildW,
        pauldronsTier,
        spikeRows,
        collarHalfW: Math.max(0.115 * S, (clr.collarHalfW || 0.14) * 0.62 * S),
        shoulderY: torsoH * 0.88,
        chestY: torsoH * 0.66,
        waistY: torsoH * 0.16,
        pauldronW: (0.145 + pauldronsTier * 0.022) * S,
        pauldronH: (0.135 + pauldronsTier * 0.018) * S,
        spikeLen: (0.048 + pauldronsTier * 0.008) * S,
        rSpikeBase: 0.0105 * S,
        rSpikeTip: 0.0018 * S,
        rRivet: 0.0075 * S,
        plaqueSize: 0.092 * S
    });

    const matPlate = makeMat('mat_thorn_plate', 'primary_surface', {
        color: pal.plate, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.90,
        microKind: 'metal', weathering: 'subtle'
    });
    const matLeather = makeMat('mat_vest_leather', 'secondary_trim', {
        color: pal.leather, roughness: 0.76, metalness: 0.04,
        microKind: 'leather', weathering: 'subtle'
    });
    const matSpike = makeMat('mat_thorn_spikes', 'metal_hardware', {
        color: pal.spike, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92,
        microKind: 'metal'
    });
    const matCloth = makeMat('mat_cloth_trim', 'cloth_accent', {
        color: pal.cloth, roughness: 0.84, metalness: 0.02,
        microKind: 'cloth_fold'
    });
    const matCore = makeMat('mat_thorn_core', 'emissive_core', {
        color: pal.core, roughness: 0.12, metalness: 0.14,
        emissive: pal.core, emissiveIntensity: nightMode ? 1.5 : 0.25,
        dayEmissive: pal.core, dayEmissiveIntensity: 0.25,
        nightEmissive: pal.core, nightEmissiveIntensity: 1.5,
        nightUseAccent: true
    });

    const matCrestDecal = makeCanvasDecal('mat_crest_decal', (ctx, w, h) => {
        drawCivilizationMotif(ctx, w, h, 'medieval_heraldry', {
            bgColor: pal.decalBg, primaryColor: pal.spike, accentColor: pal.cloth
        });
        ctx.strokeStyle = pal.spike;
        ctx.lineWidth = w * 0.032;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.43, 0, Math.PI * 2);
        ctx.stroke();
        for (let i = 0; i < 8; i++) {
            const a = (i / 8) * Math.PI * 2;
            const r0 = w * 0.36;
            const r1 = w * 0.47;
            ctx.fillStyle = pal.spike;
            ctx.beginPath();
            ctx.moveTo(w * 0.5 + Math.cos(a - 0.12) * r0, h * 0.5 + Math.sin(a - 0.12) * r0);
            ctx.lineTo(w * 0.5 + Math.cos(a) * r1, h * 0.5 + Math.sin(a) * r1);
            ctx.lineTo(w * 0.5 + Math.cos(a + 0.12) * r0, h * 0.5 + Math.sin(a + 0.12) * r0);
            ctx.closePath();
            ctx.fill();
        }
    }, { size: 512, roughness: 0.36, metalness: 0.35, clipCircle: true, alphaTest: 0.2 });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.iron_bramble;
        if (matByName.mat_thorn_plate) matByName.mat_thorn_plate.color.set(p.plate);
        if (matByName.mat_vest_leather) matByName.mat_vest_leather.color.set(p.leather);
        if (matByName.mat_thorn_spikes) matByName.mat_thorn_spikes.color.set(p.spike);
        if (matByName.mat_cloth_trim) matByName.mat_cloth_trim.color.set(p.cloth);
        if (matByName.mat_thorn_core) {
            matByName.mat_thorn_core.color.set(p.core);
            setDayEmissive(matByName.mat_thorn_core, p.core, 0.25);
            setNightEmissive(matByName.mat_thorn_core, p.core, 1.5);
        }
    });

    const vestHost = makeGroup('vest_body_host');
    vestHost.position.set(0, -L.halfH, 0);
    animGroup.add(vestHost);

    const torsoSpec = createHumanoidTorsoSpec({
        torsoH: L.torsoH,
        buildWidth: L.buildW,
        waistTuck: 0.78,
        hipFlare: 1.06,
        lordosisArch: 0.014 * S
    });

    // Primary 3 conformed shells (strictly <= 3 stacked shells)
    const underVestGeo = makeConformedGarmentShell(torsoSpec, L.torsoH * 0.04, L.torsoH * 0.94, {
        segY: 12, segA: 24, openFrontDeg: 10, clearance: 0.014 * S, thickness: 0.018 * S, hemFlare: 0.006 * S
    });
    const underVestMesh = markNamedPart(makeMesh('vest_leather_gambeson', underVestGeo, matLeather));
    vestHost.add(underVestMesh);

    const cuirassGeo = makeConformedGarmentShell(torsoSpec, L.torsoH * 0.28, L.torsoH * 0.90, {
        segY: 12, segA: 24, openFrontDeg: 0, clearance: 0.016 * S, thickness: 0.020 * S, hemFlare: 0.012 * S, isArmorPlate: true
    });
    const cuirassMesh = markNamedPart(makeMesh('thornmail_cuirass', cuirassGeo, matPlate));
    vestHost.add(cuirassMesh);

    const waistBeltGeo = makeConformedGarmentShell(torsoSpec, L.torsoH * 0.08, L.torsoH * 0.24, {
        segY: 8, segA: 24, openFrontDeg: 0, clearance: 0.012 * S, thickness: 0.016 * S, hemFlare: 0.010 * S,
        overOuterGarment: true, isTrimBand: true
    });
    const waistBeltMesh = markNamedPart(makeMesh('waist_lamellar_belt', waistBeltGeo, matLeather));
    vestHost.add(waistBeltMesh);

    // Sculpted over-shoulder leather harness straps
    for (const [idx, sgn] of [1, -1].entries()) {
        const tag = idx === 0 ? 'l' : 'r';
        const shFront = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.80, sgn * 0.48, 0.004 * S);
        const shBack = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.80, Math.PI - sgn * 0.48, 0.004 * S);
        const strapGeo = makeTorsoConformedStrap(torsoSpec, shFront, shBack, {
            mode: 'over_shoulder', clearance: 0.012 * S, strapWidth: 0.036 * S, strapThick: 0.010 * S, inBackMountSpace: false
        });
        vestHost.add(makeMesh(`shoulder_strap_${tag}`, strapGeo, matLeather));

        const bucklePos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.78, sgn * 0.48, 0.008 * S);
        const buckle = makeMesh(`shoulder_buckle_${tag}`, makeRoundedBox(0.044 * S, 0.026 * S, 0.018 * S, 0.005 * S, 2, 2.4), matSpike);
        buckle.position.set(bucklePos[0], bucklePos[1], bucklePos[2]);
        vestHost.add(buckle);
    }

    // Side cinch straps and brass buckles along left/right flanks
    for (const [idx, sgn] of [1, -1].entries()) {
        const tag = idx === 0 ? 'l' : 'r';
        for (let b = 0; b < 2; b++) {
            const yB = L.torsoH * (0.34 + b * 0.20);
            const pFlank = torsoSpec.evalOuterSurfaceAt(yB, sgn * Math.PI * 0.5, 0.004 * S);
            const cinch = makeMesh(`flank_cinch_${tag}_${b + 1}`, makeRoundedBox(0.022 * S, 0.024 * S, 0.072 * S, 0.006 * S, 2, 2.3), matLeather);
            cinch.position.set(pFlank[0], pFlank[1], pFlank[2]);
            const clasp = makeMesh(`flank_buckle_${tag}_${b + 1}`, makeRoundedBox(0.026 * S, 0.028 * S, 0.022 * S, 0.005 * S, 2, 2.4), matSpike);
            clasp.position.set(pFlank[0] + sgn * 0.004 * S, pFlank[1], pFlank[2]);
            vestHost.add(cinch, clasp);
        }
    }

    // Front waist buckle + cloth hem tabard accent
    const pWaistFront = torsoSpec.evalOuterSurfaceAt(L.waistY, 0, 0.008 * S);
    const waistBuckle = markNamedPart(makeMesh('waist_center_buckle', makeRoundedBox(0.074 * S, 0.056 * S, 0.024 * S, 0.008 * S, 2, 2.4), matSpike));
    waistBuckle.position.set(pWaistFront[0], pWaistFront[1], pWaistFront[2]);
    vestHost.add(waistBuckle);

    const pHemFront = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.06, 0, 0.002 * S);
    const frontTabard = makeMesh('front_cloth_tabard', makeCurvedPatch(0.11 * S, 0.12 * S, 0.012 * S, 0.45, 0.15, { segX: 8, segY: 6 }), matCloth);
    frontTabard.position.set(pHemFront[0], pHemFront[1] - 0.035 * S, pHemFront[2] + 0.006 * S);
    vestHost.add(frontTabard);

    // Asymmetric heroic focal detail: right-hip studded leather pouch + left-chest trophy ring
    const pPouch = torsoSpec.evalOuterSurfaceAt(L.waistY + 0.01 * S, -0.78, 0.012 * S);
    const hipPouch = markNamedPart(makeMesh('hip_trophy_pouch_r', makeRoundedBox(0.068 * S, 0.082 * S, 0.044 * S, 0.012 * S, 2, 2.4), matLeather));
    hipPouch.position.set(pPouch[0], pPouch[1], pPouch[2]);
    hipPouch.rotation.set(0, -0.68, 0.08);
    const pouchFlap = makeMesh('hip_pouch_clasp_r', makeRoundedBox(0.024 * S, 0.022 * S, 0.014 * S, 0.004 * S, 2, 2.4), matSpike);
    pouchFlap.position.set(0, 0.006 * S, 0.022 * S);
    hipPouch.add(pouchFlap);
    vestHost.add(hipPouch);

    // Front chest heraldic plaque (unobstructed flat outer face for 512px crest decal)
    const pPlaque = torsoSpec.evalOuterSurfaceAt(L.chestY - 0.03 * S, 0, 0.010 * S);
    const chestPlaque = markNamedPart(makeMesh('chest_heraldry_plaque', makeRoundedBox(L.plaqueSize, L.plaqueSize, 0.022 * S, 0.014 * S, { segments: 2, smoothness: 2.3, flatZ: true }), matPlate));
    chestPlaque.position.set(pPlaque[0], pPlaque[1], pPlaque[2]);
    vestHost.add(chestPlaque);
    mountSurfaceDecal('chest_thorn_crest_decal', chestPlaque, matCrestDecal, [L.plaqueSize * 0.84, L.plaqueSize * 0.84], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: vestHost
    });

    // Articulated high thorn-gorget collar (`collar_clasp_pivot` + `openAmount` offset)
    const pCollarAnchor = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.90, 0, 0.008 * S);
    const collarPivot = markNamedPart(mountPivotAtLocal('collar_clasp_pivot', vestHost, [0, L.torsoH * 0.90, pCollarAnchor[2]], {
        role: 'collar_clasp', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-6, 26] }, defaultOpenRatio: openAmount
    }));
    const collarOffset = makeOffsetGroup(collarPivot, 'collar_clasp_offset', { rot: [THREE.MathUtils.degToRad(openAmount * 22), 0, 0] });

    const collarArcPts = [];
    for (let i = 0; i <= 10; i++) {
        const t = i / 10;
        const a = -Math.PI * 0.82 + t * Math.PI * 1.64;
        collarArcPts.push([Math.sin(a) * L.collarHalfW, 0.038 * S + Math.cos(a) * 0.014 * S, Math.cos(a) * L.collarHalfW * 0.88 - pCollarAnchor[2]]);
    }
    const collarRim = makeMesh('gorget_collar_rim', makeTaperedTube(collarArcPts, 0.018 * S, 16, 8, { profile: 'd_trim', aspect: 1.35 }), matPlate);
    const collarCloth = makeMesh('gorget_inner_liner', makeTaperedTube(collarArcPts, 0.014 * S, 14, 8), matCloth);
    collarCloth.position.set(0, -0.008 * S, 0);
    const gorgetPlate = makeMesh('gorget_front_guard', makeRoundedBox(0.115 * S, 0.056 * S, 0.026 * S, 0.010 * S, 2, 2.4), matPlate);
    gorgetPlate.position.set(0, 0.018 * S, 0.008 * S);
    collarOffset.add(collarRim, collarCloth, gorgetPlate);

    // Sternum runic core crystal inside `core_pivot` on the gorget clasp
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', collarOffset, [0, 0.020 * S, 0.026 * S], {
        role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ', axes: ['z'], limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 14, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const coreBezel = makeMesh('core_clasp_bezel', makeFaceted(new THREE.CylinderGeometry(0.022 * S, 0.025 * S, 0.012 * S, 6)), matSpike);
    coreBezel.rotation.x = Math.PI * 0.5;
    coreBezel.position.set(0, 0, -0.006 * S);
    const coreGem = makeMesh('thorn_core_gem', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.017 * S, 0)), 0.14), matCore, false);
    corePivot.add(coreBezel, coreGem);

    // Backplate sculpted dorsal spine guard (hero back-3/4 silhouette detail)
    for (let sIdx = 0; sIdx < 4; sIdx++) {
        const yS = L.torsoH * (0.36 + sIdx * 0.145);
        const pBack = torsoSpec.evalOuterSurfaceAt(yS, Math.PI, 0.006 * S);
        const spineW = (0.068 - sIdx * 0.005) * S;
        const spinePlate = makeMesh(`back_spine_plate_${sIdx + 1}`, makeRoundedBox(spineW, 0.058 * S, 0.026 * S, 0.008 * S, 2, 2.3), matPlate);
        spinePlate.position.set(pBack[0], pBack[1], pBack[2]);
        vestHost.add(spinePlate);

        const pDorsalBase = [pBack[0], pBack[1], pBack[2] + 0.012 * S];
        const pDorsalMid = [pBack[0], pBack[1] + 0.016 * S, pBack[2] - L.spikeLen * 0.65];
        const pDorsalTip = [pBack[0], pBack[1] + 0.036 * S, pBack[2] - L.spikeLen * 1.18];
        const dorsalSpike = makeMesh(`back_spine_thorn_${sIdx + 1}`, makeTaperedTube([pDorsalBase, pDorsalMid, pDorsalTip], [L.rSpikeBase * 1.15, L.rSpikeBase * 0.6, L.rSpikeTip], 6, 6), matSpike);
        vestHost.add(dorsalSpike);
    }

    // Parametric barbed thorn spikes across cuirass front, flanks, and back (`spikeRows` knob)
    const upVec = new THREE.Vector3(0, 1, 0);
    const rowFracs = spikeRows === 1 ? [0.76] : (spikeRows === 2 ? [0.78, 0.44] : [0.80, 0.56, 0.34]);
    let spikeIdx = 0;
    for (let r = 0; r < rowFracs.length; r++) {
        const yRow = L.torsoH * rowFracs[r];
        const slice = torsoSpec.evalAtY(yRow);
        const angles = r === 0
            ? [-0.62, 0.62, -1.22, 1.22, Math.PI - 0.52, Math.PI + 0.52]
            : [-0.52, 0.52, -1.18, 1.18, Math.PI - 0.56, Math.PI + 0.56];
        for (const ang of angles) {
            spikeIdx++;
            const pSurf = torsoSpec.evalOuterSurfaceAt(yRow, ang, 0.002 * S);
            const outDir = new THREE.Vector3(pSurf[0], 0, pSurf[2] - slice.cz).normalize();
            const jitterX = (rand() - 0.5) * 0.08;
            const jitterY = 0.24 + (rand() - 0.5) * 0.12;
            const tipDir = new THREE.Vector3(outDir.x + jitterX, jitterY, outDir.z).normalize();
            const sLen = L.spikeLen * (r === 0 ? 1.12 : 0.92);

            const pBase = [pSurf[0] - outDir.x * 0.014 * S, pSurf[1] - 0.002 * S, pSurf[2] - outDir.z * 0.014 * S];
            const pMid = [pSurf[0] + outDir.x * sLen * 0.48, pSurf[1] + sLen * 0.14, pSurf[2] + outDir.z * sLen * 0.48];
            const pTip = [pSurf[0] + tipDir.x * sLen, pSurf[1] + tipDir.y * sLen, pSurf[2] + tipDir.z * sLen];

            const thornMesh = makeMesh(`cuirass_thorn_${spikeIdx}`, makeTaperedTube([pBase, pMid, pTip], [L.rSpikeBase, L.rSpikeBase * 0.55, L.rSpikeTip], 6, 6), matSpike);
            const washer = makeMesh(`cuirass_thorn_base_${spikeIdx}`, makeFaceted(new THREE.CylinderGeometry(L.rSpikeBase * 1.45, L.rSpikeBase * 1.65, 0.010 * S, 6)), matPlate);
            washer.position.set(pSurf[0], pSurf[1], pSurf[2]);
            washer.quaternion.setFromUnitVectors(upVec, outDir);
            vestHost.add(thornMesh, washer);
        }
    }

    // Chunky 1.8x rivets along cuirass upper & lower rims
    for (let i = 0; i < 6; i++) {
        const a = -0.95 + (i / 5) * 1.90;
        const pRiv = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.30, a, 0.004 * S);
        const rivet = makeMesh(`cuirass_rivet_${i + 1}`, makeFaceted(new THREE.OctahedronGeometry(L.rRivet, 0)), matSpike);
        rivet.position.set(pRiv[0], pRiv[1], pRiv[2]);
        vestHost.add(rivet);
    }

    // Hinged spiked shoulder pauldrons (`hasSpikedPauldrons` structure knob + `openAmount` flare)
    if (hasSpikedPauldrons) {
        for (const [idx, sgn] of [1, -1].entries()) {
            const tag = idx === 0 ? 'l' : 'r';
            const pShAnchor = torsoSpec.evalOuterSurfaceAt(L.shoulderY, sgn * Math.PI * 0.5, -0.010 * S);
            const pPivot = markNamedPart(mountPivotAtLocal(`pauldron_${tag}_pivot`, vestHost, [pShAnchor[0], pShAnchor[1], pShAnchor[2]], {
                role: 'shoulder_pauldron', kind: 'rigid_pivot', order: 'XYZ', axes: ['z'],
                limitsDeg: { z: sgn > 0 ? [-10, 45] : [-45, 10] }, defaultOpenRatio: openAmount
            }));
            const pOffset = makeOffsetGroup(pPivot, `pauldron_${tag}_offset`, {
                rot: [0, 0, sgn * THREE.MathUtils.degToRad(openAmount * 36)]
            });

            const upperDome = makeMesh(`pauldron_upper_${tag}`, makeCurvedPatch(L.pauldronW, L.pauldronH, 0.020 * S, 1.35, 0.95, { segX: 10, segY: 8, oval: 0.78 }), matPlate);
            upperDome.position.set(sgn * L.pauldronW * 0.42, 0.014 * S, 0);
            upperDome.rotation.set(0, sgn * Math.PI * 0.5, -sgn * 0.38);

            const trimArch = makeMesh(`pauldron_trim_${tag}`, makeRoundedBox(L.pauldronW * 0.85, 0.020 * S, L.pauldronH * 0.92, 0.007 * S, 2, 2.3), matSpike);
            trimArch.position.set(sgn * L.pauldronW * 0.38, -0.026 * S, 0);
            trimArch.rotation.set(0, 0, -sgn * 0.36);
            pOffset.add(upperDome, trimArch);

            if (pauldronsTier >= 2) {
                const lowerLame = makeMesh(`pauldron_lower_${tag}`, makeCurvedPatch(L.pauldronW * 0.92, L.pauldronH * 0.64, 0.016 * S, 1.2, 0.65, { segX: 8, segY: 6, oval: 0.72 }), matLeather);
                lowerLame.position.set(sgn * L.pauldronW * 0.54, -0.048 * S, 0);
                lowerLame.rotation.set(0, sgn * Math.PI * 0.5, -sgn * 0.24);
                pOffset.add(lowerLame);
            }

            // Crowned pauldron thorn spikes (3 spikes per pauldron)
            const spCount = pauldronsTier >= 3 ? 4 : 3;
            for (let k = 0; k < spCount; k++) {
                const zOff = (-0.042 + (k / (spCount - 1)) * 0.084) * S;
                const xB = sgn * (L.pauldronW * 0.34 + (k % 2) * 0.016 * S);
                const yB = 0.024 * S - (k % 2) * 0.010 * S;
                const pSpLen = L.spikeLen * (1.25 + (k === 1 ? 0.22 : 0));
                const pSpike = makeMesh(`pauldron_thorn_${tag}_${k + 1}`, makeTaperedTube([
                    [xB - sgn * 0.012 * S, yB - 0.010 * S, zOff],
                    [xB + sgn * pSpLen * 0.52, yB + pSpLen * 0.42, zOff * 1.15],
                    [xB + sgn * pSpLen * 0.88, yB + pSpLen * 0.92, zOff * 1.25]
                ], [L.rSpikeBase * 1.2, L.rSpikeBase * 0.62, L.rSpikeTip], 6, 6), matSpike);
                pOffset.add(pSpike);
            }

            addCollider({
                name: `col_pauldron_${tag}`, type: 'box', parentNode: pOffset,
                center: [sgn * L.pauldronW * 0.44, 0, 0],
                halfExtents: [L.pauldronW * 0.52, L.pauldronH * 0.52, L.pauldronH * 0.52],
                layer: 'equipment'
            });
        }
    }

    // Standard hardware sockets & primary torso collider
    addSocket('attach_root', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'cape_gear' });
    addSocket('belt_pouch_l', animGroup, [0.17 * S * L.buildW, -L.halfH + L.waistY, 0.06 * S], [0, 0.45, 0], {
        accepts: ['pickup', 'prop_small']
    });

    addCollider({
        name: 'col_vest_torso', type: 'box', parentNode: animGroup,
        center: [0, 0, 0],
        halfExtents: [0.22 * S * L.buildW, L.halfH * 0.96, 0.16 * S * L.buildW],
        layer: 'equipment'
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked',
        rigMetrics: {}
    });
}