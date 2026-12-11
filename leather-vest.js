// Asset: leather_vest | Pack: wearables_accessory_pack | OpenPoly3D V1.0 Recipe
// Sculpted RPG ranger leather vest with quilted collar, brass buckles, laced spine,
// articulated hip utility pouch, optional layered shoulder guards, and cross-chest bandolier.

export const meta = {
    id: 'leather_vest',
    name: 'Leather Vest',
    pack: 'wearables_accessory_pack',
    archetype: 'wearable_accessory',
    rigClass: 'handheld_showcase',
    pivot: 'attach-point',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.42, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_torso', 'openable_pouch'],
    sceneTags: ['vest', 'leather', 'armor', 'wearable', 'ranger', 'fantasy'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 35, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'saddle_brown', options: ['saddle_brown', 'forest_ranger', 'shadow_rogue'] },
        fitClearance: { type: 'number', group: 'proportion', default: 1.0, min: 0.9, max: 1.15, step: 0.05 },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 },
        hasShoulderPads: { type: 'boolean', group: 'structure', default: true },
        hasBandolier: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Saddle Ranger', values: { colorway: 'saddle_brown', fitClearance: 1.0, scale: 1.0, hasShoulderPads: true, hasBandolier: true, openAmount: 0.0, nightMode: false } },
        compact_min: { label: 'Light Scout Vest', values: { colorway: 'saddle_brown', fitClearance: 0.9, scale: 0.85, hasShoulderPads: false, hasBandolier: false, openAmount: 0.0, nightMode: false } },
        grand_max: { label: 'Heavy Warden Vest', values: { colorway: 'forest_ranger', fitClearance: 1.15, scale: 1.15, hasShoulderPads: true, hasBandolier: true, openAmount: 0.2, nightMode: false } },
        night_or_state: { label: 'Shadow Rogue Open', values: { colorway: 'shadow_rogue', fitClearance: 1.05, scale: 1.0, hasShoulderPads: true, hasBandolier: true, openAmount: 0.8, nightMode: true } },
        alt_silhouette: { label: 'Bandolier Tracker', values: { colorway: 'forest_ranger', fitClearance: 1.0, scale: 1.0, hasShoulderPads: false, hasBandolier: true, openAmount: 0.4, nightMode: false } }
    },
    relatedAssets: ['ranger_leather_bracers', 'adventurer_belt_pack', 'scout_hood_cloak', 'traveler_leather_boots'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, strictLayout, rand,
        makeGroup, makeOffsetGroup, mountPivotAtLocal, makeBonePivot,
        makeMat, makeMesh, makeStrutBetween, makeRoundedBox, makeTaperedTube, makeCurvedPatch, makeFaceted,
        makeCanvasDecal, mountSurfaceDecal, makeSkinnedTube,
        inferEquipmentRoleProfile, evalWearableClearance, createHumanoidTorsoSpec,
        makeConformedGarmentShell, makeTorsoConformedStrap,
        registerStyleUpdater, markNamedPart, addSocket, addCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['saddle_brown', 'forest_ranger', 'shadow_rogue'], 'saddle_brown');
    const fitClearance = clamp(options.fitClearance, 0.9, 1.15, 1.0);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);
    const hasShoulderPads = options.hasShoulderPads !== undefined ? Boolean(options.hasShoulderPads) : true;
    const hasBandolier = options.hasBandolier !== undefined ? Boolean(options.hasBandolier) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, fitClearance, scale: S, hasShoulderPads, hasBandolier, openAmount, nightMode });

    const PALETTES = {
        saddle_brown: {
            leather: '#7C4825',
            trim: '#4D2B16',
            lining: '#E8D9BE',
            hardware: '#D4A24C',
            strap: '#5E361C',
            charm: '#FF9E2C',
            crestBg: '#3D2110',
            crestInk: '#E3B963'
        },
        forest_ranger: {
            leather: '#325E43',
            trim: '#233D2E',
            lining: '#E3DEC9',
            hardware: '#C99B48',
            strap: '#5C3A21',
            charm: '#4EF0A0',
            crestBg: '#1D3326',
            crestInk: '#D8B464'
        },
        shadow_rogue: {
            leather: '#3A3A46',
            trim: '#24242D',
            lining: '#6A5B6E',
            hardware: '#B8C4D0',
            strap: '#2E2A36',
            charm: '#00E5FF',
            crestBg: '#1C1C24',
            crestInk: '#93D8EC'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.saddle_brown;

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const clr = evalWearableClearance('backpack', {
        fitClearance,
        buildWidth: roleProfile.hostBuildWidth,
        pauldronsTier: hasShoulderPads ? 2 : 1
    });

    const torsoH = 0.56 * S;
    const torsoSpec = createHumanoidTorsoSpec({
        torsoH,
        buildWidth: roleProfile.hostBuildWidth * fitClearance,
        waistTuck: 0.86,
        hipFlare: 1.06
    });

    const L = strictLayout({
        S,
        torsoH,
        vestBotY: 0.04 * S,
        vestTopY: 0.52 * S,
        collarY: 0.535 * S,
        beltBotY: 0.065 * S,
        beltTopY: 0.145 * S,
        openFrontDeg: 28,
        rRivet: 0.0085 * S,
        rGrommet: 0.009 * S,
        rVial: 0.012 * S,
        pouchW: 0.105 * S,
        pouchH: 0.115 * S,
        pouchD: 0.056 * S,
        fitClearance,
        shoulderHalfW: Math.max(0.20 * S, (clr.torsoHalfW || 0.20) * S)
    });

    const matLeather = makeMat('mat_vest_leather', 'primary_surface', {
        color: pal.leather, roughness: 0.72, metalness: 0.04,
        microTexture: true, microKind: 'leather', normalScale: 0.45,
        aoMode: 'warm', weathering: 'subtle'
    });
    const matTrim = makeMat('mat_vest_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.64, metalness: 0.05,
        microTexture: true, microKind: 'leather', normalScale: 0.38,
        aoMode: 'warm', weathering: 'subtle'
    });
    const matLining = makeMat('mat_vest_lining', 'cloth_accent', {
        color: pal.lining, roughness: 0.88, metalness: 0.02,
        microTexture: true, microKind: 'cloth_fold', normalScale: 0.40,
        aoMode: 'warm'
    });
    const matStrap = makeMat('mat_vest_strap', 'secondary_trim', {
        color: pal.strap, roughness: 0.68, metalness: 0.04,
        microTexture: true, microKind: 'leather', normalScale: 0.42,
        aoMode: 'warm'
    });
    const matHardware = makeMat('mat_vest_hardware', 'metal_hardware', {
        color: pal.hardware, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.90,
        aoMode: 'warm'
    });
    const matInterior = makeMat('mat_pouch_interior', 'secondary_trim', {
        color: '#221712', roughness: 0.90, metalness: 0.02, aoMode: 'warm'
    });
    const matCharm = makeMat('mat_vest_charm', 'emissive_core', {
        color: pal.charm, roughness: 0.12, metalness: 0.14,
        emissive: pal.charm, emissiveIntensity: nightMode ? 1.35 : 0.22,
        dayEmissive: pal.charm, dayEmissiveIntensity: 0.22,
        nightEmissive: pal.charm, nightEmissiveIntensity: 1.35,
        nightUseAccent: true
    });

    const matCrestDecal = makeCanvasDecal('mat_vest_crest', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const r = w * 0.46;
        ctx.fillStyle = pal.crestBg;
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = pal.crestInk;
        ctx.lineWidth = w * 0.032;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.86, 0, Math.PI * 2);
        ctx.stroke();

        ctx.lineWidth = w * 0.018;
        ctx.beginPath();
        ctx.moveTo(cx, cy - r * 0.58);
        ctx.lineTo(cx + r * 0.34, cy);
        ctx.lineTo(cx, cy + r * 0.58);
        ctx.lineTo(cx - r * 0.34, cy);
        ctx.closePath();
        ctx.stroke();

        ctx.fillStyle = pal.crestInk;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.12, 0, Math.PI * 2);
        ctx.fill();

        ctx.font = `bold ${Math.round(w * 0.11)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('RANGER', cx, cy + r * 0.72, w * 0.54);
    }, {
        size: 512, clipCircle: true, roughness: 0.62, metalness: 0.12,
        dayEmissive: '#000000', dayEmissiveIntensity: 0,
        nightEmissive: pal.charm, nightEmissiveIntensity: 0.28, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.saddle_brown;
        if (matByName.mat_vest_leather) matByName.mat_vest_leather.color.set(p.leather);
        if (matByName.mat_vest_trim) matByName.mat_vest_trim.color.set(p.trim);
        if (matByName.mat_vest_lining) matByName.mat_vest_lining.color.set(p.lining);
        if (matByName.mat_vest_strap) matByName.mat_vest_strap.color.set(p.strap);
        if (matByName.mat_vest_hardware) matByName.mat_vest_hardware.color.set(p.hardware);
        if (matByName.mat_vest_charm) {
            matByName.mat_vest_charm.color.set(p.charm);
            setDayEmissive(matByName.mat_vest_charm, p.charm, 0.22);
            setNightEmissive(matByName.mat_vest_charm, p.charm, 1.35);
        }
        if (matByName.mat_vest_crest) {
            setNightEmissive(matByName.mat_vest_crest, p.charm, 0.28);
        }
    });

    const vestRoot = markNamedPart(makeGroup('vest_body_root'));
    vestRoot.position.set(0, -L.torsoH * 0.5, 0);
    animGroup.add(vestRoot);

    // 1. Primary Conformed Garment Shells (3 stacked layers max: inner lining, main vest, waist cinch belt)
    const liningGeo = makeConformedGarmentShell(torsoSpec, L.vestBotY + 0.012 * S, L.vestTopY + 0.022 * S, {
        openFrontDeg: 18, clearance: 0.008 * S, thickness: 0.013 * S, hemFlare: 0.006 * S, segY: 16, segA: 26
    });
    vestRoot.add(markNamedPart(makeMesh('vest_lining_shell', liningGeo, matLining)));

    const outerVestGeo = makeConformedGarmentShell(torsoSpec, L.vestBotY, L.vestTopY, {
        openFrontDeg: L.openFrontDeg, clearance: 0.015 * S, thickness: 0.024 * S,
        hemFlare: 0.018 * S, lapelFlare: 0.015 * S, isArmorPlate: true, segY: 18, segA: 30
    });
    const outerVestMesh = markNamedPart(makeMesh('vest_outer_shell', outerVestGeo, matLeather));
    vestRoot.add(outerVestMesh);

    const waistBeltGeo = makeConformedGarmentShell(torsoSpec, L.beltBotY, L.beltTopY, {
        openFrontDeg: 10, clearance: 0.010 * S, thickness: 0.016 * S,
        overOuterGarment: true, isTrimBand: true, segY: 6, segA: 26
    });
    vestRoot.add(markNamedPart(makeMesh('vest_waist_belt', waistBeltGeo, matTrim)));

    // 2. Rolled Collar Arch & Sculpted Shoulder Yokes
    const collarPts = [];
    for (let i = 0; i <= 12; i++) {
        const ang = THREE.MathUtils.degToRad(34 + (292 * i) / 12);
        const pt = torsoSpec.evalOuterSurfaceAt(L.vestTopY, ang, 0.004 * S);
        collarPts.push([pt[0], L.collarY + Math.sin((i / 12) * Math.PI) * 0.022 * S, pt[2]]);
    }
    vestRoot.add(markNamedPart(makeMesh('vest_collar_arch', makeTaperedTube(collarPts, [0.016 * S, 0.024 * S, 0.016 * S], 20, 8), matTrim)));

    for (const [idx, sgn] of [1, -1].entries()) {
        const tag = idx === 0 ? 'l' : 'r';
        const pFront = torsoSpec.evalOuterSurfaceAt(L.vestTopY - 0.07 * S, sgn * THREE.MathUtils.degToRad(44), 0.006 * S);
        const pTop = torsoSpec.evalOuterSurfaceAt(L.vestTopY + 0.01 * S, sgn * THREE.MathUtils.degToRad(88), 0.012 * S);
        const pBack = torsoSpec.evalOuterSurfaceAt(L.vestTopY - 0.08 * S, sgn * THREE.MathUtils.degToRad(136), 0.006 * S);
        const yokeGeo = makeTaperedTube([pFront, [pTop[0], pTop[1] + 0.018 * S, pTop[2]], pBack], [0.028 * S, 0.034 * S, 0.028 * S], 14, 8, {
            profile: 'strap', aspect: 0.34, normalHint: [0, 1, 0]
        });
        vestRoot.add(markNamedPart(makeMesh(`vest_shoulder_yoke_${tag}`, yokeGeo, matTrim)));

        // Reinforced front vertical plackets
        const plPts = [];
        for (let k = 0; k <= 6; k++) {
            const y = L.beltTopY + ((L.vestTopY - 0.02 * S - L.beltTopY) * k) / 6;
            const p = torsoSpec.evalOuterSurfaceAt(y, sgn * THREE.MathUtils.degToRad(L.openFrontDeg * 0.56), 0.005 * S);
            plPts.push(p);
        }
        vestRoot.add(makeMesh(`vest_placket_${tag}`, makeTaperedTube(plPts, 0.018 * S, 12, 8, {
            profile: 'strap', aspect: 0.42, normalHint: [0, 0, 1]
        }), matTrim));
    }

    // 3. Front Horizontal Brass Buckle Straps & Waist Belt Buckle
    const chestStrapYs = [L.vestTopY - 0.11 * S, L.vestTopY - 0.20 * S, L.vestTopY - 0.29 * S];
    for (let i = 0; i < chestStrapYs.length; i++) {
        const y = chestStrapYs[i];
        const pL = torsoSpec.evalOuterSurfaceAt(y, THREE.MathUtils.degToRad(26), 0.008 * S);
        const pC = torsoSpec.evalOuterSurfaceAt(y, 0, 0.016 * S);
        const pR = torsoSpec.evalOuterSurfaceAt(y, -THREE.MathUtils.degToRad(26), 0.008 * S);
        vestRoot.add(makeMesh(`chest_strap_${i}`, makeTaperedTube([pL, pC, pR], 0.015 * S, 10, 6, {
            profile: 'strap', aspect: 0.35, normalHint: [0, 0, 1]
        }), matStrap));

        const buckleFrame = makeMesh(`chest_buckle_${i}`, makeRoundedBox(0.036 * S, 0.032 * S, 0.014 * S, 0.005 * S, 2, 2.4), matHardware);
        buckleFrame.position.set(pC[0], pC[1], pC[2] + 0.004 * S);
        const bucklePin = makeMesh(`chest_pin_${i}`, makeRoundedBox(0.020 * S, 0.008 * S, 0.018 * S, 0.002 * S, 1, 2.2), matHardware);
        bucklePin.position.set(pC[0], pC[1], pC[2] + 0.006 * S);
        vestRoot.add(buckleFrame, bucklePin);

        for (const [rIdx, pEnd] of [pL, pR].entries()) {
            const riv = makeMesh(`chest_rivet_${i}_${rIdx}`, new THREE.CylinderGeometry(L.rRivet, L.rRivet, 0.012 * S, 8), matHardware);
            riv.rotation.x = Math.PI * 0.5;
            riv.position.set(pEnd[0], pEnd[1], pEnd[2] + 0.003 * S);
            vestRoot.add(riv);
        }
    }

    const beltFront = torsoSpec.evalOuterSurfaceAt((L.beltBotY + L.beltTopY) * 0.5, 0, 0.010 * S);
    const beltBuckle = markNamedPart(makeMesh('waist_belt_buckle', makeRoundedBox(0.068 * S, 0.062 * S, 0.020 * S, 0.008 * S, 2, 2.5), matHardware));
    beltBuckle.position.set(beltFront[0], beltFront[1], beltFront[2] + 0.006 * S);
    const beltKeeper = makeMesh('waist_belt_keeper', makeRoundedBox(0.022 * S, 0.068 * S, 0.024 * S, 0.006 * S, 2, 2.4), matTrim);
    beltKeeper.position.set(beltFront[0] + 0.050 * S, beltFront[1], beltFront[2] - 0.004 * S);
    beltKeeper.rotation.y = 0.24;
    vestRoot.add(beltBuckle, beltKeeper);

    // 4. Articulated Hip Utility Pouch (Lower Right Front: -X, +Z) with openAmount flap
    const pouchAz = -THREE.MathUtils.degToRad(48);
    const pouchAnchor = torsoSpec.evalOuterSurfaceAt(L.beltBotY + 0.035 * S, pouchAz, -0.004 * S);
    const pouchGroup = markNamedPart(makeGroup('hip_pouch_group'));
    pouchGroup.position.set(pouchAnchor[0], pouchAnchor[1], pouchAnchor[2]);
    pouchGroup.rotation.y = pouchAz;
    vestRoot.add(pouchGroup);

    const pouchBody = markNamedPart(makeMesh('pouch_body', makeRoundedBox(L.pouchW, L.pouchH, L.pouchD, 0.014 * S, 2, 2.5), matStrap));
    pouchBody.position.set(0, 0, L.pouchD * 0.42);
    const pouchInterior = makeMesh('pouch_interior', makeRoundedBox(L.pouchW * 0.78, L.pouchH * 0.32, L.pouchD * 0.68, 0.006 * S, 1, 2.2), matInterior);
    pouchInterior.position.set(0, L.pouchH * 0.38, L.pouchD * 0.42);
    const pouchScroll = makeMesh('pouch_scroll_peek', new THREE.CylinderGeometry(0.015 * S, 0.015 * S, L.pouchW * 0.68, 10), matLining);
    pouchScroll.rotation.z = Math.PI * 0.5 + (rand() - 0.5) * 0.08;
    pouchScroll.position.set(0, L.pouchH * 0.46, L.pouchD * 0.44);
    const pouchClaspStud = makeMesh('pouch_clasp_stud', new THREE.CylinderGeometry(0.011 * S, 0.012 * S, 0.014 * S, 8), matHardware);
    pouchClaspStud.rotation.x = Math.PI * 0.5;
    pouchClaspStud.position.set(0, -L.pouchH * 0.14, L.pouchD * 0.92);
    pouchGroup.add(pouchBody, pouchInterior, pouchScroll, pouchClaspStud);

    const flapLidPivot = markNamedPart(mountPivotAtLocal('flap_lid_pivot', pouchGroup, [0, L.pouchH * 0.48, L.pouchD * 0.10], {
        role: 'pouch_lid', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-105, 0] }, defaultOpenRatio: openAmount
    }));
    const flapLidOffset = makeOffsetGroup(flapLidPivot, 'flap_lid_offset', { rot: [-openAmount * 1.45, 0, 0] });
    const flapTop = makeMesh('pouch_flap_top', makeRoundedBox(L.pouchW * 1.04, 0.018 * S, L.pouchD * 0.94, 0.007 * S, 2, 2.4), matTrim);
    flapTop.position.set(0, 0.006 * S, L.pouchD * 0.40);
    const flapFront = makeMesh('pouch_flap_front', makeRoundedBox(L.pouchW * 0.98, L.pouchH * 0.62, 0.016 * S, 0.007 * S, 2, 2.4), matTrim);
    flapFront.position.set(0, -L.pouchH * 0.28, L.pouchD * 0.84);
    const flapBuckle = makeMesh('pouch_flap_buckle', makeRoundedBox(0.026 * S, 0.026 * S, 0.012 * S, 0.005 * S, 2, 2.4), matHardware);
    flapBuckle.position.set(0, -L.pouchH * 0.48, L.pouchD * 0.91);
    flapLidOffset.add(flapTop, flapFront, flapBuckle);

    // 5. Optional Layered Leather Shoulder Pads (Structure Knob)
    if (hasShoulderPads) {
        for (const [idx, sgn] of [1, -1].entries()) {
            const tag = idx === 0 ? 'l' : 'r';
            const shAnchor = torsoSpec.evalOuterSurfaceAt(L.vestTopY - 0.045 * S, sgn * Math.PI * 0.5, 0.004 * S);
            const padGroup = markNamedPart(makeGroup(`shoulder_pad_${tag}_group`));
            padGroup.position.set(shAnchor[0], shAnchor[1] + 0.025 * S, shAnchor[2]);
            padGroup.rotation.y = sgn * Math.PI * 0.5;
            padGroup.rotation.x = -0.32;
            vestRoot.add(padGroup);

            const padUpper = makeMesh(`shoulder_pad_upper_${tag}`, makeCurvedPatch(0.145 * S, 0.115 * S, 0.022 * S, 0.028 * S, 0.016 * S, { oval: 0.72 }), matLeather);
            padUpper.position.set(0, 0.012 * S, 0.018 * S);
            const padLower = makeMesh(`shoulder_pad_lower_${tag}`, makeCurvedPatch(0.132 * S, 0.088 * S, 0.018 * S, 0.024 * S, 0.012 * S, { oval: 0.68 }), matTrim);
            padLower.position.set(0, -0.048 * S, 0.024 * S);
            padLower.rotation.x = 0.22;
            const padTrimRim = makeMesh(`shoulder_pad_rim_${tag}`, makeRoundedBox(0.105 * S, 0.016 * S, 0.016 * S, 0.005 * S, 2, 2.4), matHardware);
            padTrimRim.position.set(0, 0.042 * S, 0.028 * S);
            padGroup.add(padUpper, padLower, padTrimRim);

            for (const [rIdx, rx] of [-0.038 * S, 0.038 * S].entries()) {
                const riv = makeMesh(`shoulder_pad_rivet_${tag}_${rIdx}`, new THREE.CylinderGeometry(L.rRivet, L.rRivet, 0.012 * S, 8), matHardware);
                riv.rotation.x = Math.PI * 0.5;
                riv.position.set(rx, -0.038 * S, 0.035 * S);
                padGroup.add(riv);
            }
        }
    }

    // 6. Optional Cross-Chest Bandolier, Vial Loops & Glowing Compass Charm (Structure Knob)
    if (hasBandolier) {
        const bandStart = torsoSpec.evalOuterSurfaceAt(L.vestTopY - 0.02 * S, THREE.MathUtils.degToRad(68), 0.010 * S);
        const bandEnd = torsoSpec.evalOuterSurfaceAt(L.beltBotY + 0.05 * S, -THREE.MathUtils.degToRad(62), 0.010 * S);
        const bandGeo = makeTorsoConformedStrap(torsoSpec, bandStart, bandEnd, {
            mode: 'cross_chest', inBackMountSpace: false, clearance: 0.024 * S,
            strapWidth: 0.046 * S, strapThick: 0.014 * S
        });
        vestRoot.add(markNamedPart(makeMesh('vest_bandolier_strap', bandGeo, matStrap)));

        // Asymmetric glowing ranger compass medallion on upper-left chest bandolier
        const charmPos = torsoSpec.evalOuterSurfaceAt(L.vestTopY - 0.13 * S, THREE.MathUtils.degToRad(36), 0.026 * S);
        const charmBezel = markNamedPart(makeMesh('bandolier_compass_bezel', new THREE.CylinderGeometry(0.030 * S, 0.032 * S, 0.018 * S, 12), matHardware));
        charmBezel.rotation.x = Math.PI * 0.5;
        charmBezel.rotation.z = -0.35;
        charmBezel.position.set(charmPos[0], charmPos[1], charmPos[2]);
        const charmGem = makeMesh('bandolier_compass_gem', makeFaceted(new THREE.OctahedronGeometry(0.018 * S, 0)), matCharm, false);
        charmGem.position.set(charmPos[0] + 0.004 * S, charmPos[1], charmPos[2] + 0.012 * S);
        vestRoot.add(charmBezel, charmGem);

        // 2 small brass-capped alchemical vial loops along lower bandolier
        for (let v = 0; v < 2; v++) {
            const vY = L.vestTopY - (0.24 + v * 0.075) * S;
            const vAz = THREE.MathUtils.degToRad(6 - v * 28);
            const vPos = torsoSpec.evalOuterSurfaceAt(vY, vAz, 0.026 * S);
            const vialBody = makeMesh(`bandolier_vial_${v}`, new THREE.CylinderGeometry(L.rVial, L.rVial * 0.92, 0.052 * S, 8), matCharm, false);
            vialBody.position.set(vPos[0], vPos[1], vPos[2]);
            vialBody.rotation.z = -0.48;
            vialBody.rotation.y = vAz;
            const vialCap = makeMesh(`bandolier_vial_cap_${v}`, new THREE.CylinderGeometry(L.rVial * 1.12, L.rVial * 1.12, 0.014 * S, 8), matHardware);
            vialCap.position.set(vPos[0] + 0.013 * S, vPos[1] + 0.025 * S, vPos[2]);
            vialCap.rotation.z = -0.48;
            vestRoot.add(vialBody, vialCap);
        }
    }

    // 7. Back-3/4 Detailing: Laced Corset Spine, Brass Grommets, Embossed Guild Crest & Cinch Tassel
    const backMid = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.50, Math.PI, 0.002 * S);
    const spinePanel = markNamedPart(makeMesh('back_spine_panel', makeRoundedBox(0.076 * S, 0.34 * S, 0.022 * S, 0.008 * S, 2, 2.4), matTrim));
    spinePanel.position.set(0, L.torsoH * 0.50, backMid[2] - 0.006 * S);
    vestRoot.add(spinePanel);

    const crestPos = torsoSpec.evalOuterSurfaceAt(L.vestTopY - 0.11 * S, Math.PI, 0.010 * S);
    const crestMedallion = markNamedPart(makeMesh('back_crest_medallion', makeRoundedBox(0.115 * S, 0.115 * S, 0.020 * S, 0.018 * S, 2, 2.6), matTrim));
    crestMedallion.position.set(0, crestPos[1], crestPos[2] - 0.008 * S);
    vestRoot.add(crestMedallion);
    mountSurfaceDecal('back_crest_decal', crestMedallion, matCrestDecal, [0.094 * S, 0.094 * S], {
        face: '-z', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: vestRoot
    });

    const laceYs = [L.beltTopY + 0.04 * S, L.beltTopY + 0.10 * S, L.beltTopY + 0.16 * S, L.beltTopY + 0.22 * S];
    for (let i = 0; i < laceYs.length; i++) {
        const y = laceYs[i];
        const bPt = torsoSpec.evalOuterSurfaceAt(y, Math.PI, 0.010 * S);
        const lx = 0.026 * S;
        const pL = [lx, y, bPt[2] - 0.008 * S];
        const pR = [-lx, y, bPt[2] - 0.008 * S];

        for (const [gIdx, gx] of [lx, -lx].entries()) {
            const grommet = makeMesh(`back_grommet_${i}_${gIdx}`, new THREE.CylinderGeometry(L.rGrommet, L.rGrommet, 0.010 * S, 8), matHardware);
            grommet.rotation.x = Math.PI * 0.5;
            grommet.position.set(gx, y, bPt[2] - 0.007 * S);
            vestRoot.add(grommet);
        }
        makeStrutBetween(`back_lace_${i}`, pL, pR, 0.0045 * S, matLining, { embed: 0.004 * S, radialSeg: 6, parent: vestRoot });
    }

    // Skinned leather cinch tassel on lower-left back
    const tasselAnchor = torsoSpec.evalOuterSurfaceAt(L.beltBotY + 0.02 * S, THREE.MathUtils.degToRad(152), 0.006 * S);
    const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', vestRoot, tasselAnchor, {
        role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-25, 35], z: [-25, 25] }
    }));
    const tasselKnot = makeMesh('tassel_knot', makeRoundedBox(0.024 * S, 0.024 * S, 0.020 * S, 0.007 * S, 2, 2.4), matHardware);
    tasselPivot.add(tasselKnot);
    makeSkinnedTube('vest_cinch_tassel', [
        [0, 0, 0],
        [0.010 * S, -0.055 * S, -0.014 * S],
        [0.018 * S, -0.115 * S, -0.026 * S]
    ], [0.010 * S, 0.008 * S, 0.005 * S], matStrap, {
        boneCount: 2, bonePrefix: 'tassel', parent: tasselPivot, pinRoot: true,
        profile: 'strap', aspect: 0.45, normalHint: [0, 0, -1], tubularSeg: 10, radialSeg: 6
    });

    // 8. Standard Hardware Sockets & Analytical Colliders
    const backSlotPt = torsoSpec.evalOuterSurfaceAt(L.vestTopY - 0.12 * S, Math.PI, 0.016 * S);
    const leftHipPt = torsoSpec.evalOuterSurfaceAt(L.beltBotY + 0.04 * S, THREE.MathUtils.degToRad(84), 0.014 * S);

    addSocket('attach_root', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'cape_gear' });
    addSocket('quiver_slot', vestRoot, [0, backSlotPt[1], backSlotPt[2] - 0.012 * S], [0, Math.PI, 0], { accepts: ['ammo_quiver', 'backpack'] });
    addSocket('belt_pouch_l', vestRoot, leftHipPt, [0, Math.PI * 0.5, 0], { accepts: ['pickup', 'prop_small'] });

    const midSlice = torsoSpec.evalOuterAtY(L.torsoH * 0.5, 0.015 * S);
    addCollider({
        name: 'col_vest_torso', type: 'box', parentNode: animGroup,
        center: [0, 0, 0],
        halfExtents: [midSlice.rx + (hasShoulderPads ? 0.045 * S : 0.015 * S), L.torsoH * 0.48, midSlice.rz + 0.025 * S],
        layer: 'equipment'
    });
    addCollider({
        name: 'col_vest_pouch', type: 'box', parentNode: pouchGroup,
        center: [0, 0, L.pouchD * 0.45],
        halfExtents: [L.pouchW * 0.54, L.pouchH * 0.54, L.pouchD * 0.54],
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