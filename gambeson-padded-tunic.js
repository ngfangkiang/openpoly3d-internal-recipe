// Asset: gambeson_padded_tunic | Pack: wearables_accessory_pack | OpenPoly3D V1.0 Recipe
// Archetype: wearable_accessory | Rig: handheld_showcase | Pivot: attach-point (locked)
// Quilted medieval gambeson padded tunic with vertical channels, front buckles, belt pouch, pauldrons & heraldry.

export const meta = {
    id: 'gambeson_padded_tunic',
    name: 'Gambeson Padded Tunic',
    pack: 'wearables_accessory_pack',
    archetype: 'wearable_accessory',
    rigClass: 'handheld_showcase',
    pivot: 'attach-point',
    shading: 'hybrid',
    gridSnap: 0,
    placement: {
        surface: 'socket',
        clearanceRadius: 0.48,
        canStackOnTop: false,
        defaultForwardAxis: '+Z',
        upAxis: '+Y'
    },
    affordances: ['equippable_torso', 'padded_armor', 'articulated_clasp'],
    sceneTags: ['gambeson', 'tunic', 'armor', 'medieval', 'wearable', 'cloth', 'fantasy'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 35, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: {
            type: 'select',
            group: 'style',
            default: 'linen_militia',
            options: ['linen_militia', 'royal_crimson', 'ranger_moss', 'night_guard']
        },
        fitClearance: { type: 'number', group: 'proportion', default: 1.0, min: 0.9, max: 1.2, step: 0.05 },
        pauldronsTier: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        hasBeltPouch: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Militia Quilted',
            values: { colorway: 'linen_militia', fitClearance: 1.0, pauldronsTier: 2, hasBeltPouch: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Light Scout Vest',
            values: { colorway: 'ranger_moss', fitClearance: 0.9, pauldronsTier: 1, hasBeltPouch: false, openAmount: 0.0, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Royal Heavy Guard',
            values: { colorway: 'royal_crimson', fitClearance: 1.15, pauldronsTier: 3, hasBeltPouch: true, openAmount: 0.2, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Night Watch Open',
            values: { colorway: 'night_guard', fitClearance: 1.05, pauldronsTier: 2, hasBeltPouch: true, openAmount: 0.8, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Tournament Cuirass',
            values: { colorway: 'royal_crimson', fitClearance: 1.0, pauldronsTier: 3, hasBeltPouch: false, openAmount: 0.4, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['padded_coif_hood', 'leather_archer_bracers', 'medieval_kite_shield', 'arming_sword_belt'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, strictLayout,
        makeGroup, makeMat, makeMesh, makeOffsetGroup, mountPivotAtLocal,
        makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube, makeCurvedPatch, makeFaceted,
        createHumanoidTorsoSpec, makeConformedGarmentShell, inferEquipmentRoleProfile, evalWearableClearance,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart, addSocket, addCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['linen_militia', 'royal_crimson', 'ranger_moss', 'night_guard'], 'linen_militia');
    const fitClearance = clamp(options.fitClearance, 0.9, 1.2, 1.0);
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 2);
    const hasBeltPouch = options.hasBeltPouch !== undefined ? Boolean(options.hasBeltPouch) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, fitClearance, pauldronsTier, hasBeltPouch, openAmount, nightMode, scale: S });

    const PALETTES = {
        linen_militia: { cloth: '#D9C8A9', clothTrim: '#B59E7A', leather: '#5A3A22', lining: '#3B2D23', hardware: '#D4A24C', gem: '#FF9E2C', crestBg: '#8E3238' },
        royal_crimson: { cloth: '#9E2B39', clothTrim: '#C93B4B', leather: '#472C1B', lining: '#2B1D1B', hardware: '#DFB054', gem: '#FF9E2C', crestBg: '#233B6E' },
        ranger_moss: { cloth: '#3E6B4B', clothTrim: '#56805E', leather: '#523822', lining: '#263026', hardware: '#C49A48', gem: '#42E695', crestBg: '#3C2D1E' },
        night_guard: { cloth: '#353D4B', clothTrim: '#4C5668', leather: '#2C2420', lining: '#1D2128', hardware: '#B8C4D0', gem: '#00E5FF', crestBg: '#222836' }
    };
    const pal = PALETTES[colorway] || PALETTES.linen_militia;

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const clr = evalWearableClearance('cape_gear', {
        fitClearance,
        buildWidth: roleProfile.hostBuildWidth,
        pauldronsTier
    });

    const L = strictLayout({
        S,
        fitClearance,
        pauldronsTier,
        hasBeltPouch,
        openAmount,
        torsoH: 0.64 * S,
        torsoOffsetY: -0.34 * S,
        chestRx: Math.max(0.205 * S, (clr.torsoHalfW || 0.195) * S * fitClearance),
        chestRz: Math.max(0.145 * S, (clr.torsoDepth || 0.14) * S * fitClearance),
        collarH: 0.088 * S,
        rCollarOuter: 0.118 * S * fitClearance,
        rCollarInner: 0.088 * S * fitClearance,
        beltY0: 0.19 * S,
        beltY1: 0.285 * S,
        beltMidY: 0.238 * S,
        sleeveLen: 0.24 * S,
        rSleeveTop: 0.072 * S * fitClearance,
        rSleeveEnd: 0.056 * S * fitClearance,
        rRivet: 0.0085 * S
    });

    const matCloth = makeMat('mat_gambeson_cloth', 'primary_surface', {
        color: pal.cloth, roughness: 0.88, metalness: 0.02,
        microKind: 'cloth_fold', aoMode: 'warm', weathering: 'subtle'
    });
    const matClothTrim = makeMat('mat_gambeson_trim', 'cloth_accent', {
        color: pal.clothTrim, roughness: 0.84, metalness: 0.02,
        microKind: 'cloth_fold', aoMode: 'warm'
    });
    const matLining = makeMat('mat_gambeson_lining', 'secondary_trim', {
        color: pal.lining, roughness: 0.90, metalness: 0.01,
        microKind: 'cloth', aoMode: 'warm'
    });
    const matLeather = makeMat('mat_gambeson_leather', 'secondary_trim', {
        color: pal.leather, roughness: 0.72, metalness: 0.04,
        microKind: 'leather', aoMode: 'warm', weathering: 'subtle'
    });
    const matHardware = makeMat('mat_gambeson_hardware', 'metal_hardware', {
        color: pal.hardware, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matGem = makeMat('mat_gambeson_gem', 'emissive_core', {
        color: pal.gem, roughness: 0.12, metalness: 0.12,
        emissive: pal.gem, emissiveIntensity: nightMode ? 1.35 : 0.18,
        dayEmissive: pal.gem, dayEmissiveIntensity: 0.18,
        nightEmissive: pal.gem, nightEmissiveIntensity: 1.35,
        nightUseAccent: true
    });

    const matHeraldryDecal = makeCanvasDecal('mat_gambeson_heraldry', (ctx, w, h) => {
        drawCivilizationMotif(ctx, w, h, 'medieval_heraldry', {
            bgColor: pal.crestBg,
            primaryColor: pal.hardware,
            accentColor: pal.cloth
        });
        ctx.strokeStyle = pal.hardware;
        ctx.lineWidth = Math.max(4, w * 0.035);
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.45, 0, Math.PI * 2);
        ctx.stroke();
    }, { size: 256, clipCircle: true, roughness: 0.78, metalness: 0.08 });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.linen_militia;
        if (matByName.mat_gambeson_cloth) matByName.mat_gambeson_cloth.color.set(p.cloth);
        if (matByName.mat_gambeson_trim) matByName.mat_gambeson_trim.color.set(p.clothTrim);
        if (matByName.mat_gambeson_lining) matByName.mat_gambeson_lining.color.set(p.lining);
        if (matByName.mat_gambeson_leather) matByName.mat_gambeson_leather.color.set(p.leather);
        if (matByName.mat_gambeson_hardware) matByName.mat_gambeson_hardware.color.set(p.hardware);
        if (matByName.mat_gambeson_gem) {
            matByName.mat_gambeson_gem.color.set(p.gem);
            setDayEmissive(matByName.mat_gambeson_gem, p.gem, 0.18);
            setNightEmissive(matByName.mat_gambeson_gem, p.gem, 1.35);
        }
    });

    const tunicBody = markNamedPart(makeGroup('tunic_body_group'));
    tunicBody.position.set(0, L.torsoOffsetY, 0);
    animGroup.add(tunicBody);

    const torsoSpec = createHumanoidTorsoSpec({
        torsoH: L.torsoH,
        chestRx: L.chestRx,
        chestRz: L.chestRz,
        waistTuck: 0.82,
        hipFlare: 1.08
    });

    const evalTorsoPt = (y, angDeg, extraOffset = 0) => {
        const sl = torsoSpec.evalOuterAtY(y, extraOffset);
        const rad = (angDeg * Math.PI) / 180;
        return [sl.rx * Math.sin(rad), y, sl.cz + sl.rz * Math.cos(rad)];
    };

    // 1. Primary Quilted Torso Shell & Recessed Inner Lining
    const tunicShellGeo = makeConformedGarmentShell(torsoSpec, 0.0, L.torsoH * 0.96, {
        segY: 14, segA: 24, openFrontDeg: 10,
        clearance: 0.008 * S, thickness: 0.024 * S, hemFlare: 0.036 * S
    });
    const tunicShell = markNamedPart(makeMesh('gambeson_torso_shell', tunicShellGeo, matCloth));
    tunicBody.add(tunicShell);

    const innerCoreGeo = torsoSpec.makeTorsoGeo({ tubularSeg: 10, radialSeg: 18, smoothCapNormals: true });
    const innerLining = makeMesh('gambeson_inner_lining', innerCoreGeo, matLining);
    innerLining.scale.set(0.94, 0.96, 0.94);
    innerLining.position.set(0, 0.012 * S, 0);
    tunicBody.add(innerLining);

    // 2. Quilted Shoulder Yoke (Layer 2)
    const yokeGeo = makeConformedGarmentShell(torsoSpec, L.torsoH * 0.68, L.torsoH * 0.95, {
        segY: 6, segA: 22, openFrontDeg: 16,
        clearance: 0.010 * S, thickness: 0.013 * S, isTrimBand: true
    });
    tunicBody.add(markNamedPart(makeMesh('gambeson_shoulder_yoke', yokeGeo, matClothTrim)));

    // 3. Signature Plump Vertical Quilted Channels (Front, Sides & Back)
    const quiltAnglesDeg = [22, 50, 80, 112, 146, -22, -50, -80, -112, -146];
    const quiltYSamples = [0.025, 0.14, 0.28, 0.44, 0.60, 0.76, 0.91].map((f) => f * L.torsoH);
    for (let i = 0; i < quiltAnglesDeg.length; i++) {
        const ang = quiltAnglesDeg[i];
        const pts = quiltYSamples.map((y) => evalTorsoPt(y, ang, -0.002 * S));
        const rMid = 0.017 * S;
        const rTip = 0.011 * S;
        const ribGeo = makeTaperedTube(pts, [rTip, rMid, rMid, rMid, rMid, rMid, rTip], 14, 8, {
            profile: 'round', capEnds: true
        });
        tunicBody.add(makeMesh(`gambeson_quilt_rib_${i + 1}`, ribGeo, i % 2 === 0 ? matCloth : matClothTrim));
    }

    // Horizontal Lower Hem Leather Piping Trim
    const hemPts = [];
    for (let i = 0; i <= 20; i++) {
        const deg = -170 + (340 * i) / 20;
        hemPts.push(evalTorsoPt(0.012 * S, deg, 0.008 * S));
    }
    tunicBody.add(makeMesh('gambeson_hem_piping', makeTaperedTube(hemPts, 0.010 * S, 24, 6, { capEnds: true }), matLeather));

    // 4. High Standing Padded Collar (Hollow Watertight Ring) + Piping
    const neckSl = torsoSpec.evalOuterAtY(L.torsoH * 0.94, 0.0);
    const collarProfile = [
        [L.rCollarOuter * 1.06, 0.0],
        [L.rCollarOuter * 1.04, L.collarH * 0.55],
        [L.rCollarOuter * 0.98, L.collarH * 0.94],
        [(L.rCollarOuter + L.rCollarInner) * 0.5, L.collarH],
        [L.rCollarInner * 1.02, L.collarH * 0.94],
        [L.rCollarInner, L.collarH * 0.45],
        [L.rCollarInner * 0.98, 0.0],
        [L.rCollarOuter * 1.06, 0.0]
    ];
    const collarMesh = markNamedPart(makeMesh('gambeson_standing_collar', makeLatheProfile(collarProfile, 24, [1.04, 1.0, 0.96]), matClothTrim));
    collarMesh.position.set(0, L.torsoH * 0.92, neckSl.cz);
    tunicBody.add(collarMesh);

    const collarRimPts = [];
    for (let i = 0; i <= 18; i++) {
        const a = (i / 18) * Math.PI * 2;
        const rRim = (L.rCollarOuter + L.rCollarInner) * 0.5;
        collarRimPts.push([Math.sin(a) * rRim * 1.04, L.torsoH * 0.92 + L.collarH + 0.003 * S, neckSl.cz + Math.cos(a) * rRim * 0.96]);
    }
    tunicBody.add(makeMesh('gambeson_collar_piping', makeTaperedTube(collarRimPts, 0.008 * S, 20, 6, { closed: true }), matLeather));

    // Articulated Front Collar Clasp Pivot (Responds to openAmount)
    const claspAnchor = evalTorsoPt(L.torsoH * 0.93, 14, 0.010 * S);
    const collarClaspPivot = markNamedPart(mountPivotAtLocal('collar_clasp_pivot', tunicBody, claspAnchor, {
        role: 'collar_clasp', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'], limitsDeg: { y: [-85, 0] }
    }));
    const collarClaspOff = makeOffsetGroup(collarClaspPivot, 'collar_clasp_offset', {
        rot: [0, -openAmount * 1.15, 0]
    });
    const claspStrap = makeMesh('collar_clasp_strap', makeRoundedBox(0.072 * S, 0.026 * S, 0.014 * S, 0.005 * S, 2, 2.3), matLeather);
    claspStrap.position.set(-0.032 * S, 0, 0.004 * S);
    const claspBuckle = makeMesh('collar_clasp_buckle', makeRoundedBox(0.032 * S, 0.034 * S, 0.018 * S, 0.006 * S, 2, 2.4), matHardware);
    claspBuckle.position.set(-0.056 * S, 0, 0.008 * S);
    collarClaspOff.add(claspStrap, claspBuckle);

    // 5. Front Leather Placket & Chunky Brass Buckles (+Z Hero Detail)
    const placketPts = [0.06, 0.24, 0.44, 0.64, 0.84, 0.93].map((f) => evalTorsoPt(f * L.torsoH, 0, 0.008 * S));
    tunicBody.add(markNamedPart(makeMesh('gambeson_front_placket', makeTaperedTube(placketPts, 0.020 * S, 12, 8, {
        profile: 'strap', aspect: 0.45, widthHint: [1, 0, 0], capEnds: true
    }), matLeather)));

    const buckleFracs = [0.16, 0.54, 0.72, 0.86];
    for (let i = 0; i < buckleFracs.length; i++) {
        const yB = buckleFracs[i] * L.torsoH;
        const pL = evalTorsoPt(yB, 14, 0.010 * S);
        const pC = evalTorsoPt(yB, 0, 0.015 * S);
        const pR = evalTorsoPt(yB, -14, 0.010 * S);
        tunicBody.add(makeMesh(`front_cinch_strap_${i + 1}`, makeTaperedTube([pL, pC, pR], 0.012 * S, 8, 6, {
            profile: 'strap', aspect: 0.42, capEnds: true
        }), matLeather));
        const bFrame = makeMesh(`front_buckle_${i + 1}`, makeRoundedBox(0.034 * S, 0.028 * S, 0.016 * S, 0.005 * S, 2, 2.4), matHardware);
        bFrame.position.set(pC[0], pC[1], pC[2] + 0.004 * S);
        tunicBody.add(bFrame);
    }

    // 6. Back Corset Cross-Lacing & Spine Reinforcement (-Z Back_34 Polish)
    const backSpinePts = [0.08, 0.28, 0.50, 0.72, 0.90].map((f) => evalTorsoPt(f * L.torsoH, 180, 0.006 * S));
    tunicBody.add(makeMesh('gambeson_back_spine_trim', makeTaperedTube(backSpinePts, 0.018 * S, 10, 8, {
        profile: 'strap', aspect: 0.42, widthHint: [1, 0, 0], capEnds: true
    }), matLeather));

    const backLaceFracs = [0.46, 0.58, 0.70, 0.82];
    for (let i = 0; i < backLaceFracs.length; i++) {
        const yL = backLaceFracs[i] * L.torsoH;
        const bL = evalTorsoPt(yL, 166, 0.009 * S);
        const bM = evalTorsoPt(yL, 180, 0.013 * S);
        const bR = evalTorsoPt(yL, -166, 0.009 * S);
        tunicBody.add(makeMesh(`back_lace_tie_${i + 1}`, makeTaperedTube([bL, bM, bR], 0.007 * S, 6, 6, { capEnds: true }), matCloth));
        for (const [k, pt] of [bL, bR].entries()) {
            const eyelet = makeMesh(`back_eyelet_${i + 1}_${k === 0 ? 'l' : 'r'}`, new THREE.CylinderGeometry(L.rRivet, L.rRivet, 0.008 * S, 8), matHardware);
            eyelet.rotation.x = Math.PI * 0.5;
            eyelet.position.set(pt[0], pt[1], pt[2] - 0.002 * S);
            tunicBody.add(eyelet);
        }
    }

    // 7. Wide Leather Waist Belt (Layer 3) + Hero Brass Buckle + Studs
    const beltGeo = makeConformedGarmentShell(torsoSpec, L.beltY0, L.beltY1, {
        segY: 4, segA: 24, overOuterGarment: true, clearance: 0.008 * S, thickness: 0.016 * S
    });
    tunicBody.add(markNamedPart(makeMesh('gambeson_waist_belt', beltGeo, matLeather)));

    const beltFrontPt = evalTorsoPt(L.beltMidY, 0, 0.012 * S);
    const buckleOuter = [
        [-0.044 * S, -0.048 * S], [0.044 * S, -0.048 * S],
        [0.044 * S, 0.048 * S], [-0.044 * S, 0.048 * S]
    ];
    const buckleHole = [
        [-0.024 * S, -0.028 * S], [0.024 * S, -0.028 * S],
        [0.024 * S, 0.028 * S], [-0.024 * S, 0.028 * S]
    ];
    const heroBuckle = markNamedPart(makeMesh('gambeson_hero_buckle', makeBeveledExtrude(buckleOuter, 0.018 * S, 0.004 * S, {
        axis: 'z', cornerRadius: 0.008 * S, holes: [buckleHole]
    }), matHardware));
    heroBuckle.position.set(beltFrontPt[0], beltFrontPt[1], beltFrontPt[2] + 0.012 * S);
    const bucklePin = makeMesh('gambeson_buckle_pin', makeRoundedBox(0.044 * S, 0.010 * S, 0.012 * S, 0.003 * S, 2, 2.2), matHardware);
    bucklePin.position.set(beltFrontPt[0] - 0.012 * S, beltFrontPt[1], beltFrontPt[2] + 0.020 * S);
    tunicBody.add(heroBuckle, bucklePin);

    const beltStudAngles = [36, 76, 120, 165, -36, -76, -120, -165];
    for (let i = 0; i < beltStudAngles.length; i++) {
        const pt = evalTorsoPt(L.beltMidY, beltStudAngles[i], 0.018 * S);
        const stud = makeMesh(`belt_stud_${i + 1}`, new THREE.SphereGeometry(L.rRivet * 1.15, 8, 6), matHardware);
        stud.position.set(pt[0], pt[1], pt[2]);
        tunicBody.add(stud);
    }

    // 8. Quilted Sleeves + Leather Cuffs + Optional Tiered Shoulder Pauldrons
    const shY = L.torsoH * 0.82;
    const shSl = torsoSpec.evalOuterAtY(shY, 0.0);
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const pStart = [sgn * (shSl.rx - 0.028 * S), shY, shSl.cz];
        const pMid = [sgn * (shSl.rx + 0.075 * S), shY - 0.085 * S, shSl.cz + 0.008 * S];
        const pEnd = [sgn * (shSl.rx + 0.135 * S), shY - L.sleeveLen * 0.82, shSl.cz + 0.016 * S];

        const sleeveMesh = markNamedPart(makeMesh(`gambeson_sleeve_${side}`, makeTaperedTube([pStart, pMid, pEnd], [L.rSleeveTop, L.rSleeveTop * 0.94, L.rSleeveEnd], 10, 12, {
            profile: 'round', capEnds: true
        }), matCloth));
        tunicBody.add(sleeveMesh);

        const cuffVec = [pEnd[0] - pMid[0], pEnd[1] - pMid[1], pEnd[2] - pMid[2]];
        const cuffLen = Math.hypot(cuffVec[0], cuffVec[1], cuffVec[2]) || 0.01;
        const cuffDir = [cuffVec[0] / cuffLen, cuffVec[1] / cuffLen, cuffVec[2] / cuffLen];
        const pCuffA = [pEnd[0] - cuffDir[0] * 0.036 * S, pEnd[1] - cuffDir[1] * 0.036 * S, pEnd[2] - cuffDir[2] * 0.036 * S];
        const pCuffB = [pEnd[0] + cuffDir[0] * 0.008 * S, pEnd[1] + cuffDir[1] * 0.008 * S, pEnd[2] + cuffDir[2] * 0.008 * S];
        tunicBody.add(makeMesh(`gambeson_cuff_${side}`, makeTaperedTube([pCuffA, pCuffB], [L.rSleeveEnd * 1.12, L.rSleeveEnd * 1.16], 6, 12, { capEnds: true }), matLeather));

        const pPlugA = [pEnd[0] - cuffDir[0] * 0.004 * S, pEnd[1] - cuffDir[1] * 0.004 * S, pEnd[2] - cuffDir[2] * 0.004 * S];
        const pPlugB = [pEnd[0] + cuffDir[0] * 0.012 * S, pEnd[1] + cuffDir[1] * 0.012 * S, pEnd[2] + cuffDir[2] * 0.012 * S];
        tunicBody.add(makeMesh(`gambeson_cuff_hole_${side}`, makeTaperedTube([pPlugA, pPlugB], [L.rSleeveEnd * 0.84, L.rSleeveEnd * 0.82], 4, 10, { capEnds: true }), matLining));

        if (pauldronsTier >= 2) {
            const pauldronPivot = markNamedPart(mountPivotAtLocal(`pauldron_${side}_pivot`, tunicBody, [sgn * (shSl.rx + 0.005 * S), shY + 0.055 * S, shSl.cz], {
                role: 'shoulder_armor', kind: 'rigid_pivot', order: 'XYZ', axes: ['z'],
                limitsDeg: side === 'l' ? { z: [-10, 45] } : { z: [-45, 10] }
            }));
            const pauldronOff = makeOffsetGroup(pauldronPivot, `pauldron_${side}_offset`, {
                rot: [0, 0, sgn * (-0.52)]
            });
            const mainPlate = makeMesh(`pauldron_plate_${side}`, makeCurvedPatch(0.165 * S, 0.145 * S, 0.018 * S, 2.2, 1.4, { oval: 0.72 }), matLeather);
            mainPlate.rotation.y = sgn * Math.PI * 0.5;
            mainPlate.position.set(sgn * 0.068 * S, -0.025 * S, 0);
            pauldronOff.add(mainPlate);

            const trimArch = makeMesh(`pauldron_trim_${side}`, makeRoundedBox(0.022 * S, 0.024 * S, 0.148 * S, 0.006 * S, 2, 2.4), matHardware);
            trimArch.position.set(sgn * 0.088 * S, -0.072 * S, 0);
            pauldronOff.add(trimArch);

            if (pauldronsTier >= 3) {
                const lowerLame = makeMesh(`pauldron_lame_${side}`, makeCurvedPatch(0.145 * S, 0.085 * S, 0.016 * S, 2.0, 1.1, { oval: 0.55 }), matClothTrim);
                lowerLame.rotation.y = sgn * Math.PI * 0.5;
                lowerLame.position.set(sgn * 0.086 * S, -0.105 * S, 0);
                pauldronOff.add(lowerLame);
            }

            const pRiv = makeMesh(`pauldron_rivet_${side}`, new THREE.SphereGeometry(L.rRivet * 1.25, 8, 6), matHardware);
            pRiv.position.set(sgn * 0.078 * S, 0.012 * S, 0);
            pauldronOff.add(pRiv);
        }
    }

    // 9. Embroidered Heraldry Chest Medallion (Unobstructed Upper-Left Chest +X)
    const crestPt = evalTorsoPt(L.torsoH * 0.72, 34, 0.016 * S);
    const crestPts = [];
    const rCrest = 0.044 * S;
    for (let i = 0; i < 16; i++) {
        const a = (i / 16) * Math.PI * 2;
        crestPts.push([Math.cos(a) * rCrest, Math.sin(a) * rCrest]);
    }
    const crestDisk = markNamedPart(makeMesh('gambeson_heraldry_badge', makeBeveledExtrude(crestPts, 0.014 * S, 0.003 * S, { axis: 'z' }), matLeather));
    crestDisk.position.set(crestPt[0], crestPt[1], crestPt[2]);
    crestDisk.rotation.set(-0.08, (34 * Math.PI) / 180, 0);
    tunicBody.add(crestDisk);
    mountSurfaceDecal('gambeson_heraldry_decal', crestDisk, matHeraldryDecal, [rCrest * 1.78, rCrest * 1.78], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045
    });

    // 10. Asymmetric Belt Pouch (Hinged Flap) & Ward-Brooch Baldric (Structure Knob)
    if (hasBeltPouch) {
        const pouchAnchor = evalTorsoPt(L.beltMidY - 0.045 * S, -82, 0.022 * S);
        const pouchGroup = markNamedPart(makeGroup('belt_pouch_group'));
        pouchGroup.position.set(pouchAnchor[0], pouchAnchor[1], pouchAnchor[2]);
        tunicBody.add(pouchGroup);

        const pouchBody = makeMesh('belt_pouch_body', makeRoundedBox(0.068 * S, 0.112 * S, 0.098 * S, 0.014 * S, 2, 2.4), matLeather);
        pouchBody.position.set(-0.022 * S, -0.024 * S, 0);
        const pouchLoop = makeMesh('belt_pouch_loop', makeRoundedBox(0.028 * S, 0.064 * S, 0.048 * S, 0.006 * S, 2, 2.3), matLeather);
        pouchLoop.position.set(0.014 * S, 0.040 * S, 0);
        pouchGroup.add(pouchBody, pouchLoop);

        const pouchFlapPivot = markNamedPart(mountPivotAtLocal('pouch_flap_pivot', pouchGroup, [-0.012 * S, 0.032 * S, 0], {
            role: 'pouch_lid', kind: 'rigid_pivot', order: 'XYZ', axes: ['z'], limitsDeg: { z: [-105, 0] }
        }));
        const pouchFlapOff = makeOffsetGroup(pouchFlapPivot, 'pouch_flap_offset', {
            rot: [0, 0, -openAmount * 1.35]
        });
        const flapGeo = makeRoundedBox(0.020 * S, 0.068 * S, 0.104 * S, 0.008 * S, 2, 2.4);
        const pouchFlap = makeMesh('belt_pouch_flap', flapGeo, matLeather);
        pouchFlap.position.set(-0.042 * S, -0.026 * S, 0);
        const pouchClasp = makeMesh('belt_pouch_clasp', makeRoundedBox(0.016 * S, 0.022 * S, 0.024 * S, 0.004 * S, 2, 2.4), matHardware);
        pouchClasp.position.set(-0.052 * S, -0.050 * S, 0);
        pouchFlapOff.add(pouchFlap, pouchClasp);

        // Asymmetric Enchanted Ward-Brooch on Upper-Right Chest (-X) for Localized Night Glow
        const broochPt = evalTorsoPt(L.torsoH * 0.78, -32, 0.016 * S);
        const broochGroup = makeGroup('chest_ward_brooch_group');
        broochGroup.position.set(broochPt[0], broochPt[1], broochPt[2]);
        broochGroup.rotation.set(-0.06, (-32 * Math.PI) / 180, 0);
        tunicBody.add(broochGroup);

        const broochBezel = makeMesh('ward_brooch_bezel', makeRoundedBox(0.048 * S, 0.056 * S, 0.016 * S, 0.012 * S, 2, 2.5), matHardware);
        const broochGem = makeMesh('ward_brooch_gem', makeFaceted(new THREE.OctahedronGeometry(0.018 * S, 0)), matGem, false);
        broochGem.scale.set(0.85, 1.15, 0.65);
        broochGem.position.set(0, 0, 0.009 * S);
        broochGroup.add(broochBezel, broochGem);
    }

    // 11. Standard Sockets & Analytical Colliders
    addSocket('attach_root', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'cape_gear' });
    addSocket('belt_pouch_l', tunicBody, evalTorsoPt(L.beltMidY, 82, 0.028 * S), [0, Math.PI * 0.5, 0], {
        accepts: ['pickup', 'tome', 'prop_small']
    });
    addSocket('back_mount_slot', tunicBody, evalTorsoPt(L.torsoH * 0.66, 180, 0.024 * S), [0, Math.PI, 0], {
        accepts: ['backpack', 'ammo_quiver']
    });

    addCollider({
        name: 'col_gambeson_torso',
        type: 'box',
        parentNode: animGroup,
        center: [0, 0.02 * S, 0],
        halfExtents: [L.chestRx + 0.06 * S, L.torsoH * 0.56, L.chestRz + 0.04 * S],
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