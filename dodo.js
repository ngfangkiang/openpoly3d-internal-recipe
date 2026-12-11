// Asset: dodo | Pack: animal_wild | OpenPoly3D V1.0 Recipe
// Vinyl-chibi Mauritius Island Dodo: plump pear torso, curved S-neck, hooked two-tone beak,
// stubby vestigial wings, curly powder-puff tail plume, digitigrade 3-toed legs, and asymmetric explorer satchel.

export const meta = {
    id: 'dodo',
    name: 'Island Dodo',
    pack: 'animal_wild',
    archetype: 'creature_mount',
    rigClass: 'quadruped_creature',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.46, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['wild_bird', 'bipedal_creature', 'articulated_beak'],
    sceneTags: ['dodo', 'bird', 'flightless', 'island', 'wild', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.73 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'mauritius_slate', options: ['mauritius_slate', 'tropical_ochre', 'royal_plumage'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyPlumpness: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.18, step: 0.05 },
        crestStyle: { type: 'select', group: 'structure', default: 'tuft', options: ['tuft', 'plume', 'hibiscus'] },
        hasIslandSatchel: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Mauritius Dodo',
            values: { colorway: 'mauritius_slate', accentColor: '', bodyPlumpness: 1.0, crestStyle: 'tuft', hasIslandSatchel: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Fledgling Chick',
            values: { colorway: 'tropical_ochre', accentColor: '', bodyPlumpness: 0.88, crestStyle: 'tuft', hasIslandSatchel: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Chonky Elder Dodo',
            values: { colorway: 'royal_plumage', accentColor: '', bodyPlumpness: 1.16, crestStyle: 'plume', hasIslandSatchel: true, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Firefly Scout Dodo',
            values: { colorway: 'mauritius_slate', accentColor: '#FF9E2C', bodyPlumpness: 1.02, crestStyle: 'plume', hasIslandSatchel: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Hibiscus Island Dodo',
            values: { colorway: 'tropical_ochre', accentColor: '#FF3B6B', bodyPlumpness: 1.06, crestStyle: 'hibiscus', hasIslandSatchel: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['island_palm_tree', 'giant_tortoise', 'tropical_toucan', 'wooden_explorer_crate'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, rand,
        makeMat, makeMesh, makeBonePivot, makeBoneOffset,
        createCreatureTorsoSpec, makeCreatureHeadLoft, makeCurvedPatch,
        buildCreatureNeck, buildCreatureTail, makeSkinnedLimb, makeConformedLimbCuff, makeSculptedPawOrHoof,
        makeFeatherGeo, makeLoftSurface, makeTaperedTube, makeSmoothBlob, makeRoundedBox, makeLatheProfile, makeFaceted,
        makeCanvasDecal, mountSurfaceDecal, snapToSurface, attachAnatomicalCorrectives,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket, addCollider, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['mauritius_slate', 'tropical_ochre', 'royal_plumage'], 'mauritius_slate');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyPlumpness = clamp(options.bodyPlumpness, 0.85, 1.18, 1.0);
    const crestStyle = pick(options.crestStyle, ['tuft', 'plume', 'hibiscus'], 'tuft');
    const hasIslandSatchel = options.hasIslandSatchel !== undefined ? Boolean(options.hasIslandSatchel) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, bodyPlumpness, crestStyle, hasIslandSatchel, nightMode, scale: S });

    const PALETTES = {
        mauritius_slate: {
            body: '#6E7D8B', belly: '#E6DFD3', wing: '#52606E', tail: '#F6F1E6',
            mask: '#C9C4BA', beakBase: '#8A8678', beakTip: '#363C42',
            leg: '#D8A23E', claw: '#3B342E', satchel: '#7A4C2A', strap: '#5A3A22',
            brass: '#D4A24C', flower: '#E04B5A', glow: '#FF9E2C'
        },
        tropical_ochre: {
            body: '#A57F56', belly: '#F5E7CE', wing: '#7E5B3A', tail: '#FFF6E5',
            mask: '#DECDB4', beakBase: '#9C8B6E', beakTip: '#40342A',
            leg: '#DF9B35', claw: '#3D3024', satchel: '#3B6E52', strap: '#5A3A22',
            brass: '#D4A24C', flower: '#FF6B4A', glow: '#00E5FF'
        },
        royal_plumage: {
            body: '#475F7A', belly: '#DCE4EE', wing: '#2F4359', tail: '#EEF5FB',
            mask: '#BCC6D2', beakBase: '#7E8791', beakTip: '#262C34',
            leg: '#E0AC42', claw: '#2F2C2A', satchel: '#8C3B44', strap: '#4D3222',
            brass: '#E2B455', flower: '#D9467A', glow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.mauritius_slate;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        plump: bodyPlumpness,
        torsoLen: 0.56 * S,
        halfL: 0.28 * S,
        chestRx: 0.215 * bodyPlumpness * S,
        chestRy: 0.225 * bodyPlumpness * S,
        hipY: 0.42 * S,
        bodyPitch: -0.18,
        headLen: 0.22 * S,
        craniumW: 0.185 * S,
        craniumH: 0.175 * S,
        beakLen: 0.24 * S,
        legZ: -0.02 * S,
        tailLen: 0.17 * S
    });

    const matBody = makeMat('mat_dodo_body', 'organic_skin', {
        color: pal.body, roughness: 0.72, metalness: 0.02,
        microKind: 'cloth_fold', aoShadowTint: 'plum_vinyl', airbrushGradient: 0.08
    });
    const matBelly = makeMat('mat_dodo_belly', 'organic_skin', {
        color: pal.belly, roughness: 0.74, metalness: 0.02,
        aoShadowTint: 'warm_peach', airbrushGradient: 0.06
    });
    const matWing = makeMat('mat_dodo_wing', 'secondary_trim', {
        color: pal.wing, roughness: 0.76, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matTail = makeMat('mat_dodo_tail', 'cloth_accent', {
        color: pal.tail, roughness: 0.78, metalness: 0.01, aoShadowTint: 'warm_peach'
    });
    const matMask = makeMat('mat_dodo_mask', 'organic_skin', {
        color: pal.mask, roughness: 0.48, metalness: 0.02, aoShadowTint: 'warm_peach'
    });
    const matBeakBase = makeMat('mat_dodo_beak_base', 'secondary_trim', {
        color: pal.beakBase, roughness: 0.44, metalness: 0.04, microKind: 'horn_bone'
    });
    const matBeakTip = makeMat('mat_dodo_beak_tip', 'secondary_trim', {
        color: pal.beakTip, roughness: 0.32, metalness: 0.06, microKind: 'horn_bone'
    });
    const matLeg = makeMat('mat_dodo_leg', 'organic_skin', {
        color: pal.leg, roughness: 0.56, metalness: 0.03, microKind: 'scales'
    });
    const matClaw = makeMat('mat_dodo_claw', 'secondary_trim', {
        color: pal.claw, roughness: 0.36, metalness: 0.06, microKind: 'horn_bone'
    });
    const matEye = makeMat('mat_dodo_eye', 'glass_clear', {
        color: '#1A1C22', roughness: 0.08, metalness: 0.12
    });
    const matIrisRing = makeMat('mat_dodo_iris', 'glass_clear', {
        color: '#E6A832', roughness: 0.12, metalness: 0.10
    });
    const matCatchlight = makeMat('mat_dodo_catchlight', 'emissive_core', {
        color: '#FFFFFF', roughness: 0.08, emissive: '#FFFFFF', emissiveIntensity: 0.65
    });
    const matMouth = makeMat('mat_dodo_mouth', 'organic_skin', {
        color: '#6E2E36', roughness: 0.55, metalness: 0.0
    });
    const matSatchel = makeMat('mat_dodo_satchel', 'cloth_accent', {
        color: pal.satchel, roughness: 0.74, metalness: 0.03, microKind: 'woven_basket'
    });
    const matStrap = makeMat('mat_dodo_strap', 'wood_natural', {
        color: pal.strap, roughness: 0.70, metalness: 0.04, microKind: 'leather'
    });
    const matBrass = makeMat('mat_dodo_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.55, hdrMetalness: 0.85
    });
    const matFlower = makeMat('mat_dodo_flower', 'cloth_accent', {
        color: pal.flower, roughness: 0.52, metalness: 0.02
    });
    const matLeaf = makeMat('mat_dodo_leaf', 'cloth_accent', {
        color: '#3B8C5A', roughness: 0.62, metalness: 0.02
    });
    const matGlass = makeMat('mat_dodo_jar_glass', 'glass_clear', {
        color: '#D8F1FA', roughness: 0.10, metalness: 0.08,
        transparent: true, opacity: 0.38, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_dodo_lantern_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });

    const badgeDecal = makeCanvasDecal('decal_dodo_compass', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rad = w * 0.44;
        ctx.fillStyle = '#FFF6E5';
        ctx.beginPath();
        ctx.arc(cx, cy, rad, 0, Math.PI * 2);
        ctx.fill();
        ctx.lineWidth = w * 0.05;
        ctx.strokeStyle = '#5A3A22';
        ctx.stroke();
        ctx.fillStyle = '#C93B4B';
        ctx.beginPath();
        ctx.moveTo(cx, cy - rad * 0.66);
        ctx.lineTo(cx + rad * 0.20, cy);
        ctx.lineTo(cx - rad * 0.20, cy);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = '#2F4359';
        ctx.beginPath();
        ctx.moveTo(cx, cy + rad * 0.66);
        ctx.lineTo(cx + rad * 0.20, cy);
        ctx.lineTo(cx - rad * 0.20, cy);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = '#5A3A22';
        ctx.font = `bold ${Math.round(w * 0.15)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('N', cx, cy - rad * 0.78, w * 0.4);
    }, { size: 256, clipCircle: true, roughness: 0.42 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.mauritius_slate;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_dodo_body) matByName.mat_dodo_body.color.set(p.body);
        if (matByName.mat_dodo_belly) matByName.mat_dodo_belly.color.set(p.belly);
        if (matByName.mat_dodo_wing) matByName.mat_dodo_wing.color.set(p.wing);
        if (matByName.mat_dodo_tail) matByName.mat_dodo_tail.color.set(p.tail);
        if (matByName.mat_dodo_mask) matByName.mat_dodo_mask.color.set(p.mask);
        if (matByName.mat_dodo_beak_base) matByName.mat_dodo_beak_base.color.set(p.beakBase);
        if (matByName.mat_dodo_beak_tip) matByName.mat_dodo_beak_tip.color.set(p.beakTip);
        if (matByName.mat_dodo_leg) matByName.mat_dodo_leg.color.set(p.leg);
        if (matByName.mat_dodo_claw) matByName.mat_dodo_claw.color.set(p.claw);
        if (matByName.mat_dodo_satchel) matByName.mat_dodo_satchel.color.set(p.satchel);
        if (matByName.mat_dodo_strap) matByName.mat_dodo_strap.color.set(p.strap);
        if (matByName.mat_dodo_brass) matByName.mat_dodo_brass.color.set(p.brass);
        if (matByName.mat_dodo_flower) matByName.mat_dodo_flower.color.set(p.flower);
        if (matByName.mat_dodo_lantern_glow) {
            matByName.mat_dodo_lantern_glow.color.set(g);
            setDayEmissive(matByName.mat_dodo_lantern_glow, g, 0.25);
            setNightEmissive(matByName.mat_dodo_lantern_glow, g, 1.65);
        }
    });

    // ---- 1. Root & Plump Pear Torso ----
    const bodyPivot = markNamedPart(makeBonePivot('body_pivot', animGroup, [0, L.hipY, 0], {
        role: 'creature_root', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-18, 18], y: [-30, 30], z: [-16, 16] }
    }));
    const bodyOffset = makeBoneOffset(bodyPivot, 'body_offset', [L.bodyPitch, 0, 0], [0, 0, 0], { isPreview: false });

    const torsoSpec = createCreatureTorsoSpec(L.torsoLen, L.chestRx, L.chestRy, 1.04, 0.90, 0.022 * S, {
        dorsalRidge: 0.02, sternalKeel: 0.08, bellyFlat: 0.08
    });
    const torsoMesh = markNamedPart(makeMesh('dodo_torso', torsoSpec.makeTorsoGeo({ tubularSeg: 18, radialSeg: 16 }), matBody));
    bodyOffset.add(torsoMesh);
    attachAnatomicalCorrectives(torsoMesh, { channels: ['chest_breathe'] });

    const sMid = torsoSpec.evalAtZ(0.02 * S);
    const bellyGeo = makeCurvedPatch(sMid.rx * 1.42, L.torsoLen * 0.64, 0.010 * S, 1 / (sMid.rx * 1.04), 0, { segX: 8, segY: 4, oval: 0.86 });
    const bellyMesh = makeMesh('dodo_belly_patch', bellyGeo, matBelly);
    bellyMesh.rotation.x = Math.PI * 0.5;
    bellyMesh.position.set(0, sMid.botY + 0.004 * S, 0.04 * S);
    bodyOffset.add(bellyMesh);
    bellyGeo.dispose();

    // Layered mantle feathers along back for top-down and back-3/4 silhouette richness
    const mantleGeo = makeFeatherGeo(0.14 * S, 0.072 * S, 0.016 * S, { segL: 4, ringPts: 6, droop: 0.022 * S, style: 'avian_organic' });
    for (let i = 0; i < 5; i++) {
        const xOff = (i - 2) * 0.056 * S;
        const zOff = (0.04 - Math.abs(i - 2) * 0.032) * S;
        const sBack = torsoSpec.evalAtZ(zOff);
        const fMesh = makeMesh(`dodo_mantle_feather_${i + 1}`, mantleGeo, i % 2 === 0 ? matBody : matWing);
        fMesh.position.set(xOff, sBack.topY - 0.014 * S - Math.abs(i - 2) * 0.012 * S, zOff);
        fMesh.rotation.set(0.24, Math.PI + (i - 2) * 0.14 + (rand() - 0.5) * 0.06, (i - 2) * -0.10);
        bodyOffset.add(fMesh);
    }
    mantleGeo.dispose();

    // ---- 2. Curved S-Neck & Feathered Neck Ruff ----
    const neck = buildCreatureNeck(torsoSpec, bodyOffset, matBody, {
        scale: S, zNeck: L.halfL * 0.78, embedChest: 0.045 * S, embedHead: 0.024 * S,
        neckH: 0.21 * S, neckFwd: 0.075 * S,
        rBase: 0.112 * S, rMid: 0.078 * S, rTip: 0.066 * S,
        craniumW: L.craniumW, craniumH: L.craniumH, boneCount: 3,
        name: 'dodo_neck', pivotName: 'neck_pivot', bonePrefix: 'neck'
    });
    markNamedPart(neck.neckPivot);

    const ruffGeo = makeFeatherGeo(0.088 * S, 0.052 * S, 0.014 * S, { segL: 4, ringPts: 6, droop: 0.016 * S, style: 'avian_organic' });
    const ruffCount = 8;
    for (let i = 0; i < ruffCount; i++) {
        const ang = (i / ruffCount) * Math.PI * 2;
        const info = neck.evalNeckSurfaceAt(0.14, ang, -0.008 * S);
        const ruff = makeMesh(`dodo_neck_ruff_${i + 1}`, ruffGeo, i % 2 === 0 ? matBelly : matBody);
        ruff.position.set(info.localPos[0], info.localPos[1], info.localPos[2]);
        ruff.rotation.set(0.82 + (rand() - 0.5) * 0.08, ang, 0);
        info.bone.add(ruff);
    }
    ruffGeo.dispose();

    // ---- 3. Cranium, Bare Facial Hood, Expressive Eyes & Hooked Dodo Beak ----
    const headPivot = markNamedPart(makeBonePivot('head_pivot', neck.tipBone, [0, 0, 0], {
        role: 'head_look', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-28, 32], y: [-48, 48], z: [-22, 22] }
    }));
    const headOffset = makeBoneOffset(headPivot, 'head_offset', [-L.bodyPitch, 0, 0], [0, 0.022 * S, 0.020 * S], { isPreview: false });

    const headSpec = {
        headProfile: 'avian_raptor', headLen: L.headLen,
        craniumW: L.craniumW, craniumH: L.craniumH,
        snoutW: 0.092 * S, snoutH: 0.082 * S, snoutDrop: 0.018 * S
    };
    const headGeo = makeCreatureHeadLoft(headSpec);
    const headMesh = markNamedPart(makeMesh('dodo_head', headGeo, matBody));
    headOffset.add(headMesh);
    headGeo.dispose();

    // Characteristic pale facial hood framing the beak & eyes
    const hoodGeo = makeSmoothBlob(0.072 * S, { wSeg: 10, hSeg: 8, amp: 0.02, scaleX: 1.18, scaleY: 0.96, scaleZ: 0.92 });
    const hoodMesh = makeMesh('dodo_face_mask', hoodGeo, matMask);
    hoodMesh.position.set(0, -0.004 * S, 0.072 * S);
    headOffset.add(hoodMesh);
    hoodGeo.dispose();

    // Glossy vinyl eyes with amber iris rim, dual catchlights, and sculpted eyelids
    const rEye = 0.024 * S;
    const eyeGlobeGeo = new THREE.SphereGeometry(rEye, 12, 10);
    eyeGlobeGeo.scale(0.92, 1.0, 0.58);
    const irisRimGeo = new THREE.TorusGeometry(rEye * 0.76, rEye * 0.16, 6, 14);
    const clBigGeo = new THREE.SphereGeometry(rEye * 0.25, 8, 6);
    const clSmallGeo = new THREE.SphereGeometry(rEye * 0.12, 6, 6);
    const lidGeo = makeCurvedPatch(rEye * 2.1, rEye * 0.85, 0.005 * S, 1 / (rEye * 1.1), 0, { segX: 6, segY: 3, oval: 0.85 });

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const eyeM = makeMesh(`dodo_eye_${side}`, eyeGlobeGeo, matEye, false);
        eyeM.userData.aoOccluder = false;
        eyeM.userData.aoReceiver = false;

        const rim = makeMesh(`dodo_iris_rim_${side}`, irisRimGeo, matIrisRing, false);
        rim.position.set(0, 0, rEye * 0.18);
        const clA = makeMesh(`dodo_eye_cl1_${side}`, clBigGeo, matCatchlight, false);
        clA.position.set(-sgn * rEye * 0.22, rEye * 0.26, rEye * 0.48);
        const clB = makeMesh(`dodo_eye_cl2_${side}`, clSmallGeo, matCatchlight, false);
        clB.position.set(sgn * rEye * 0.20, -rEye * 0.22, rEye * 0.46);
        eyeM.add(rim, clA, clB);

        const upperLid = makeMesh(`dodo_eyelid_up_${side}`, lidGeo, matMask);
        upperLid.position.set(0, rEye * 0.54, rEye * 0.18);
        upperLid.rotation.x = -0.32;
        const lowerLid = makeMesh(`dodo_eyelid_low_${side}`, lidGeo, matMask);
        lowerLid.position.set(0, -rEye * 0.56, rEye * 0.14);
        lowerLid.rotation.x = 0.28;
        eyeM.add(upperLid, lowerLid);

        snapToSurface(eyeM, headMesh, { parent: headOffset, azimuthDeg: sgn * 48, elevationDeg: 10, normalOffset: -rEye * 0.16 });
    }
    eyeGlobeGeo.dispose(); irisRimGeo.dispose(); clBigGeo.dispose(); clSmallGeo.dispose(); lidGeo.dispose();

    // Signature two-tone hooked dodo upper beak (cere bridge + bulbous hooked tip)
    const beakBasePath = [
        [0, 0.006 * S, 0.085 * S],
        [0, 0.014 * S, 0.145 * S],
        [0, 0.012 * S, 0.205 * S]
    ];
    const beakBaseGeo = makeLoftSurface(beakBasePath, [
        { t: 0.0, profile: 'circle', scaleX: 0.056 * S, scaleY: 0.052 * S },
        { t: 0.55, profile: 'circle', scaleX: 0.044 * S, scaleY: 0.044 * S },
        { t: 1.0, profile: 'circle', scaleX: 0.048 * S, scaleY: 0.050 * S }
    ], { tubularSeg: 10, radialSeg: 12, normalHint: [1, 0, 0], binormalHint: [0, 1, 0] });
    headOffset.add(markNamedPart(makeMesh('dodo_beak_cere', beakBaseGeo, matBeakBase)));
    beakBaseGeo.dispose();

    const beakHookPath = [
        [0, 0.012 * S, 0.190 * S],
        [0, 0.016 * S, 0.245 * S],
        [0, -0.002 * S, 0.295 * S],
        [0, -0.036 * S, 0.322 * S],
        [0, -0.068 * S, 0.314 * S]
    ];
    const beakHookGeo = makeLoftSurface(beakHookPath, [
        { t: 0.0, profile: 'circle', scaleX: 0.049 * S, scaleY: 0.052 * S },
        { t: 0.35, profile: 'circle', scaleX: 0.050 * S, scaleY: 0.056 * S },
        { t: 0.68, profile: 'circle', scaleX: 0.036 * S, scaleY: 0.044 * S },
        { t: 0.88, profile: 'circle', scaleX: 0.018 * S, scaleY: 0.022 * S },
        { t: 1.0, profile: 'circle', scaleX: 0.005 * S, scaleY: 0.006 * S }
    ], { tubularSeg: 14, radialSeg: 12, normalHint: [1, 0, 0], binormalHint: [0, 1, 0] });
    headOffset.add(markNamedPart(makeMesh('dodo_beak_hook', beakHookGeo, matBeakTip)));
    beakHookGeo.dispose();

    // Sculpted culmen ridge & lateral nostrils on beak
    const culmenGeo = makeTaperedTube([
        [0, 0.054 * S, 0.11 * S],
        [0, 0.058 * S, 0.18 * S],
        [0, 0.066 * S, 0.245 * S],
        [0, 0.036 * S, 0.295 * S]
    ], [0.014 * S, 0.012 * S, 0.016 * S, 0.008 * S], 10, 6);
    headOffset.add(makeMesh('dodo_beak_culmen', culmenGeo, matBeakTip));
    culmenGeo.dispose();

    const nostrilGeo = makeSmoothBlob(0.008 * S, { wSeg: 6, hSeg: 6, amp: 0, scaleX: 0.55, scaleY: 0.65, scaleZ: 1.5 });
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const nost = makeMesh(`dodo_nostril_${side}`, nostrilGeo, matClaw, false);
        nost.position.set(sgn * 0.042 * S, 0.020 * S, 0.165 * S);
        headOffset.add(nost);
    }
    nostrilGeo.dispose();

    // Articulated lower mandible tucked cleanly under upper beak (zero underbite)
    const jawPivot = markNamedPart(makeBonePivot('jaw_pivot', headOffset, [0, -0.028 * S, 0.095 * S], {
        role: 'jaw_open', kind: 'skinned_bone', order: 'XYZ', axes: ['x'], limitsDeg: { x: [0, 32] }
    }));
    const jawPath = [
        [0, 0, -0.015 * S],
        [0, -0.006 * S, 0.075 * S],
        [0, -0.004 * S, 0.155 * S],
        [0, -0.010 * S, 0.195 * S]
    ];
    const jawGeo = makeLoftSurface(jawPath, [
        { t: 0.0, profile: 'circle', scaleX: 0.042 * S, scaleY: 0.026 * S },
        { t: 0.5, profile: 'circle', scaleX: 0.034 * S, scaleY: 0.022 * S },
        { t: 0.85, profile: 'circle', scaleX: 0.024 * S, scaleY: 0.016 * S },
        { t: 1.0, profile: 'circle', scaleX: 0.010 * S, scaleY: 0.008 * S }
    ], { tubularSeg: 10, radialSeg: 10, normalHint: [1, 0, 0], binormalHint: [0, 1, 0] });
    jawPivot.add(makeMesh('dodo_lower_beak', jawGeo, matBeakBase));
    jawGeo.dispose();

    const tongueGeo = makeSmoothBlob(0.018 * S, { wSeg: 8, hSeg: 6, amp: 0.01, scaleX: 0.95, scaleY: 0.42, scaleZ: 2.1 });
    const tongue = makeMesh('dodo_tongue', tongueGeo, matMouth, false);
    tongue.position.set(0, 0.006 * S, 0.075 * S);
    jawPivot.add(tongue);
    tongueGeo.dispose();

    // ---- 4. Structure Knob: Head Crest / Crown Accent (Asymmetric Hero Focal) ----
    if (crestStyle === 'tuft') {
        const tuftGeo = makeFeatherGeo(0.082 * S, 0.034 * S, 0.012 * S, { segL: 4, ringPts: 6, droop: 0.018 * S, style: 'avian_organic' });
        const tuftCfg = [
            { pos: [0.008 * S, 0.078 * S, 0.02 * S], rot: [-0.95, 0.16, 0.18], mat: matBody },
            { pos: [-0.012 * S, 0.074 * S, 0.005 * S], rot: [-0.72, -0.22, -0.14], mat: matWing },
            { pos: [0.018 * S, 0.072 * S, -0.01 * S], rot: [-0.55, 0.30, 0.24], mat: matTail }
        ];
        tuftCfg.forEach((c, idx) => {
            const m = makeMesh(`dodo_crest_tuft_${idx + 1}`, tuftGeo, c.mat);
            m.position.set(c.pos[0], c.pos[1], c.pos[2]);
            m.rotation.set(c.rot[0], c.rot[1], c.rot[2]);
            headOffset.add(m);
        });
        tuftGeo.dispose();
    } else if (crestStyle === 'plume') {
        const plumeGeo = makeFeatherGeo(0.135 * S, 0.044 * S, 0.014 * S, { segL: 5, ringPts: 6, droop: 0.032 * S, style: 'plume_phoenix' });
        for (let i = 0; i < 4; i++) {
            const pMesh = makeMesh(`dodo_crest_plume_${i + 1}`, plumeGeo, i === 0 ? matTail : (i % 2 === 0 ? matBody : matWing));
            pMesh.position.set((i - 1.3) * 0.014 * S, 0.076 * S - i * 0.006 * S, (0.03 - i * 0.024) * S);
            pMesh.rotation.set(-1.12 + i * 0.18, Math.PI + (i - 1.2) * 0.12, 0.14);
            headOffset.add(pMesh);
        }
        plumeGeo.dispose();
    } else if (crestStyle === 'hibiscus') {
        const crownPos = [0.046 * S, 0.068 * S, 0.024 * S];
        const petalGeo = makeFeatherGeo(0.062 * S, 0.042 * S, 0.009 * S, { segL: 4, ringPts: 6, droop: -0.010 * S, style: 'avian_organic' });
        for (let i = 0; i < 5; i++) {
            const ang = (i / 5) * Math.PI * 2;
            const petal = makeMesh(`dodo_hibiscus_petal_${i + 1}`, petalGeo, matFlower);
            petal.position.set(crownPos[0], crownPos[1], crownPos[2]);
            petal.rotation.set(0.32, ang, 0.42);
            headOffset.add(petal);
        }
        const stamen = makeMesh('dodo_hibiscus_center', new THREE.SphereGeometry(0.016 * S, 8, 6), matGlow, false);
        stamen.position.set(crownPos[0] + 0.006 * S, crownPos[1] + 0.012 * S, crownPos[2] + 0.004 * S);
        headOffset.add(stamen);
        for (let i = 0; i < 2; i++) {
            const leaf = makeMesh(`dodo_hibiscus_leaf_${i + 1}`, petalGeo, matLeaf);
            leaf.position.set(crownPos[0] - 0.016 * S, crownPos[1] - 0.008 * S, crownPos[2] - 0.014 * S);
            leaf.rotation.set(0.18, Math.PI * (0.75 + i * 0.45), 0.35);
            headOffset.add(leaf);
        }
        petalGeo.dispose();
    }

    // ---- 5. Stubby Vestigial Flightless Wings ----
    const stubFeatherGeo = makeFeatherGeo(0.125 * S, 0.056 * S, 0.015 * S, { segL: 4, ringPts: 6, droop: 0.014 * S, style: 'avian_organic' });
    const covertGeo = makeSmoothBlob(0.052 * S, { wSeg: 8, hSeg: 6, amp: 0.02, scaleX: 0.62, scaleY: 0.88, scaleZ: 1.45 });
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const wAnchor = torsoSpec.evalSurfaceAt(L.halfL * 0.14, sgn * Math.PI * 0.5, -0.020 * S);
        const wingPivot = markNamedPart(makeBonePivot(`wing_${side}_pivot`, bodyOffset, wAnchor, {
            role: 'wing_flap', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y', 'z'],
            limitsDeg: { x: [-22, 22], y: [-20, 32], z: [-42, 42] }
        }));
        const wingOff = makeBoneOffset(wingPivot, `wing_${side}_off`, [0.10, sgn * 0.14, sgn * -0.18], [0, 0, 0], { isPreview: false });

        const covert = makeMesh(`dodo_wing_covert_${side}`, covertGeo, matWing);
        covert.position.set(sgn * 0.018 * S, -0.006 * S, -0.022 * S);
        wingOff.add(covert);

        for (let k = 0; k < 4; k++) {
            const wf = makeMesh(`dodo_wing_feather_${side}_${k + 1}`, stubFeatherGeo, k === 3 ? matTail : matWing);
            wf.position.set(sgn * (0.026 + k * 0.004) * S, (0.018 - k * 0.016) * S, (-0.018 - k * 0.016) * S);
            wf.rotation.set(0.18 - k * 0.08, Math.PI + sgn * (0.14 + k * 0.05), sgn * (-0.12 - k * 0.05));
            wingOff.add(wf);
        }
    }
    stubFeatherGeo.dispose();
    covertGeo.dispose();

    // ---- 6. Iconic Curly Powder-Puff Tail Plume ----
    const tailRes = buildCreatureTail(torsoSpec, bodyOffset, matTail, {
        scale: S, style: 'terrestrial', name: 'dodo_tail_base',
        zAttach: -L.halfL * 0.78, embed: 0.036 * S, length: L.tailLen, droopY: -0.08 * S,
        rBase: 0.056 * S, rMid: 0.044 * S, rTip: 0.024 * S,
        boneCount: 2, bonePrefix: 'tail', pivotName: 'tail_pivot'
    });
    markNamedPart(tailRes.tailPivot);
    for (const b of tailRes.bones) {
        registerJoint(b, { role: 'tail_wag', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'], limitsDeg: { x: [-20, 28], y: [-35, 35] } });
    }

    const curlOffsets = [
        { x: 0, y: 0.010 * S, z: 0, yaw: 0, roll: 0, s: 1.08 },
        { x: 0.030 * S, y: 0.004 * S, z: 0.010 * S, yaw: 0.36, roll: -0.22, s: 0.96 },
        { x: -0.030 * S, y: 0.004 * S, z: 0.010 * S, yaw: -0.36, roll: 0.22, s: 0.96 },
        { x: 0.018 * S, y: -0.012 * S, z: -0.014 * S, yaw: 0.22, roll: -0.14, s: 0.88 },
        { x: -0.018 * S, y: -0.012 * S, z: -0.014 * S, yaw: -0.22, roll: 0.14, s: 0.88 }
    ];
    curlOffsets.forEach((c, idx) => {
        const cs = c.s * S;
        const curlGeo = makeTaperedTube([
            [0, 0, 0],
            [0, 0.048 * cs, -0.042 * cs],
            [0, 0.105 * cs, -0.026 * cs],
            [0, 0.118 * cs, 0.028 * cs],
            [0, 0.082 * cs, 0.048 * cs]
        ], [0.020 * cs, 0.028 * cs, 0.032 * cs, 0.022 * cs, 0.010 * cs], 12, 7);
        const curlMesh = makeMesh(`dodo_tail_plume_${idx + 1}`, curlGeo, matTail);
        curlMesh.position.set(c.x, c.y, c.z);
        curlMesh.rotation.set(0, c.yaw, c.roll);
        tailRes.tipBone.add(curlMesh);
        curlGeo.dispose();
    });

    // ---- 7. Sturdy Bipedal Digitigrade Avian Legs & 3-Toed Feet ----
    const D2R = Math.PI / 180;
    const restDeg = -18;
    const lowerDeg = 38;
    const ankleDeg = -20;
    const a1 = restDeg * D2R;
    const a2 = (restDeg + lowerDeg) * D2R;
    const a3 = (restDeg + lowerDeg + ankleDeg) * D2R;
    const upperFrac = 0.36;
    const lowerFrac = 0.36;
    const tarsusFrac = 0.28;
    const cosSum = upperFrac * Math.cos(a1) + lowerFrac * Math.cos(a2) + tarsusFrac * Math.cos(a3);

    const sLeg = torsoSpec.evalAtZ(L.legZ);
    const legOriginY = sLeg.cy - sLeg.ry * 0.34;
    const totalLegDrop = Math.max(0.18 * S, (L.hipY + legOriginY - 0.030 * S) / Math.max(0.6, cosSum));
    const upperLen = totalLegDrop * upperFrac;
    const lowerLen = totalLegDrop * lowerFrac;
    const tarsusLen = totalLegDrop * tarsusFrac;

    const halluxGeo = makeTaperedTube([[0, 0, 0], [0, -0.008 * S, -0.052 * S]], [0.014 * S, 0.006 * S], 6, 6);
    const bandGeo = new THREE.TorusGeometry(0.026 * S, 0.007 * S, 6, 12);

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_r${side}`, matLeg, {
            digitigrade: true, profile: 'anatomical_leg', isLeg: true,
            upperLen, lowerLen, tarsusLen,
            rTop: 0.054 * S, rJoint: 0.032 * S, rEnd: 0.023 * S, chubbyFlare: 0.22,
            restAngleXDeg: restDeg, lowerBendXDeg: lowerDeg, ankleBendXDeg: ankleDeg,
            origin: [sgn * (sLeg.rx * 0.46), legOriginY, L.legZ],
            upperBoneName: `leg_r${side}_pivot`, lowerBoneName: `shin_r${side}_pivot`, ankleBoneName: `ankle_r${side}_pivot`,
            parent: bodyPivot
        });
        registerJoint(leg.upperBone, leg.jointSpecs.upper);
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);
        if (leg.ankleBone && leg.jointSpecs.ankle) registerJoint(leg.ankleBone, leg.jointSpecs.ankle);

        // Plump feathered drumstick cuff bridging torso to scaly leg
        const drumGeo = makeConformedLimbCuff(leg, {
            segment: 'upper', yStartFrac: 0.0, yEndFrac: 0.88,
            clearance: 0.014 * S, flareTop: 0.022 * S, flareBot: 0.008 * S, radialSeg: 12
        });
        leg.upperAttachFrame.add(makeMesh(`dodo_drumstick_${side}`, drumGeo, matBody));
        drumGeo.dispose();

        // Asymmetric brass explorer band on left ankle only
        if (side === 'l' && leg.ankleAttachFrame) {
            const band = makeMesh('dodo_ankle_band_l', bandGeo, matBrass);
            band.rotation.x = Math.PI * 0.5;
            band.position.set(0, -tarsusLen * 0.48, 0);
            leg.ankleAttachFrame.add(band);
        }

        // Sculpted 3-toed bird foot + rear hallux toe planted flat on y = 0
        const footHost = leg.ankleBone || leg.lowerBone;
        const footPos = leg.footLocalPos || leg.endLocalPos;
        const footRot = leg.footWorldFlatRot || leg.endRestRot;
        const footGrp = makeSculptedPawOrHoof(`dodo_foot_${side}`, 'dino_three_toe', {
            primary: matLeg, claw: matClaw
        }, { scale: S * 0.78 });
        footGrp.position.set(footPos[0], footPos[1], footPos[2]);
        footGrp.rotation.set(footRot[0], footRot[1], footRot[2]);

        const hallux = makeMesh(`dodo_hallux_${side}`, halluxGeo, matLeg);
        hallux.position.set(0, 0.012 * S, -0.022 * S);
        footGrp.add(hallux);
        footHost.add(footGrp);
    }
    halluxGeo.dispose();
    bandGeo.dispose();

    // ---- 8. Structure Knob: Asymmetric Island Satchel & Firefly Jar Lantern ----
    if (hasIslandSatchel) {
        const harnessPts = [];
        for (let i = 0; i < 16; i++) {
            const ang = (i / 16) * Math.PI * 2;
            const zLoop = -0.02 * S + Math.cos(ang) * 0.05 * S;
            const pt = torsoSpec.evalSurfaceAt(zLoop, ang, 0.008 * S);
            harnessPts.push(pt);
        }
        const harnessGeo = makeTaperedTube(harnessPts, 0.014 * S, 20, 6, { closed: true, profile: 'strap' });
        bodyOffset.add(makeMesh('dodo_satchel_strap', harnessGeo, matStrap));
        harnessGeo.dispose();

        const satchelFrame = torsoSpec.evalSurfaceFrameAt(-0.04 * S, -Math.PI * 0.56, 0.024 * S);
        const satchelGrp = makeBonePivot('satchel_pivot', bodyOffset, satchelFrame.pos, {
            role: 'prop_sway', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'],
            limitsDeg: { x: [-12, 12], z: [-15, 10] }
        });
        const satchelOff = makeBoneOffset(satchelGrp, 'satchel_off', [0, 0, -0.18], [0, 0, 0], { isPreview: false });

        const bagGeo = makeRoundedBox(0.068 * S, 0.115 * S, 0.125 * S, 0.018 * S, 2, 2.25);
        const bagMesh = makeMesh('dodo_satchel_bag', bagGeo, matSatchel);
        satchelOff.add(bagMesh);
        bagGeo.dispose();

        const flapGeo = makeRoundedBox(0.074 * S, 0.054 * S, 0.130 * S, 0.014 * S, 2, 2.2);
        const flapMesh = makeMesh('dodo_satchel_flap', flapGeo, matStrap);
        flapMesh.position.set(-0.004 * S, 0.036 * S, 0);
        satchelOff.add(flapMesh);
        flapGeo.dispose();

        mountSurfaceDecal('dodo_satchel_badge', bagMesh, badgeDecal, [0.058 * S, 0.058 * S], {
            face: '-x', shape: 'circle', surfaceOffset: 0.0045, offsetUV: [0, -0.016 * S], conformToSurface: 'auto'
        });

        const buckleGeo = makeRoundedBox(0.016 * S, 0.024 * S, 0.022 * S, 0.004 * S, 2, 2.1);
        const buckle = makeMesh('dodo_satchel_buckle', buckleGeo, matBrass);
        buckle.position.set(-0.038 * S, 0.014 * S, 0);
        satchelOff.add(buckle);
        buckleGeo.dispose();

        // Hanging firefly-jar lantern on front strap clasp (localized <= 10% emissive glow)
        const jarPos = [-0.022 * S, -0.058 * S, 0.064 * S];
        const jarLathe = makeLatheProfile([
            [0, -0.032 * S], [0.020 * S, -0.032 * S], [0.028 * S, -0.016 * S],
            [0.028 * S, 0.016 * S], [0.018 * S, 0.028 * S], [0, 0.028 * S]
        ], 12);
        const jarGlass = makeMesh('dodo_lantern_jar', jarLathe, matGlass, false);
        jarGlass.position.set(jarPos[0], jarPos[1], jarPos[2]);
        satchelOff.add(jarGlass);
        jarLathe.dispose();

        const capLathe = makeLatheProfile([
            [0, 0.024 * S], [0.022 * S, 0.024 * S], [0.022 * S, 0.038 * S], [0, 0.038 * S]
        ], 10);
        const jarCap = makeMesh('dodo_lantern_cap', capLathe, matBrass);
        jarCap.position.set(jarPos[0], jarPos[1], jarPos[2]);
        satchelOff.add(jarCap);
        capLathe.dispose();

        const rLantern = 0.014 * S;
        const coreGeo = makeFaceted(new THREE.OctahedronGeometry(rLantern, 0));
        const coreMesh = makeMesh('dodo_lantern_core', coreGeo, matGlow, false);
        coreMesh.position.set(jarPos[0], jarPos[1] - 0.002 * S, jarPos[2]);
        satchelOff.add(coreMesh);
    }

    // ---- 9. Standard Sockets & Colliders ----
    addSocket('head_top', headPivot, [0, L.craniumH * 0.52, 0.02 * S], [0, 0, 0], { accepts: ['hat', 'vfx_status'] });
    addSocket('mouth_fx', jawPivot, [0, 0.004 * S, 0.16 * S], [0, 0, 0], { accepts: ['vfx_breath'] });

    addAutoCollider(animGroup, { name: 'col_dodo_body', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'creature' });
    addCollider({
        name: 'col_dodo_head', type: 'sphere', parentNode: headPivot,
        center: [0, 0.02 * S, 0.10 * S], radius: 0.14 * S, layer: 'creature'
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only',
        rigMetrics: ({ alignShiftY }) => ({
            legLength: Number(totalLegDrop.toFixed(4)),
            rearLegLength: Number(totalLegDrop.toFixed(4)),
            hipHeight: Number((L.hipY + alignShiftY).toFixed(4)),
            axleSpan: 0
        })
    });
}