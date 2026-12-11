// Asset: messenger_bag | Pack: wearables_accessory_pack | OpenPoly3D V1.0 Recipe
// Archetype: wearable_accessory | Rig: hinge_mechanism | Pivot: attach-point

export const meta = {
    id: 'messenger_bag',
    name: 'Courier Messenger Bag',
    pack: 'wearables_accessory_pack',
    archetype: 'wearable_accessory',
    rigClass: 'hinge_mechanism',
    pivot: 'attach-point',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.42, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_back', 'openable_flap', 'crossbody_strap'],
    sceneTags: ['messenger_bag', 'satchel', 'courier', 'wearable', 'backpack', 'leather'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 35, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'heritage_leather', options: ['heritage_leather', 'ranger_canvas', 'cyber_courier'] },
        strapMode: { type: 'select', group: 'structure', default: 'worn', options: ['worn', 'tucked'] },
        pauldronsTier: { type: 'number', group: 'proportion', default: 1, min: 1, max: 3, step: 1 },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        hasSideGear: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Heritage Courier', values: { colorway: 'heritage_leather', strapMode: 'worn', pauldronsTier: 1, openAmount: 0.0, hasSideGear: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Tucked', values: { colorway: 'heritage_leather', strapMode: 'tucked', pauldronsTier: 1, openAmount: 0.0, hasSideGear: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Heavy Ranger Pack', values: { colorway: 'ranger_canvas', strapMode: 'worn', pauldronsTier: 3, openAmount: 0.4, hasSideGear: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Night Cyber Courier', values: { colorway: 'cyber_courier', strapMode: 'worn', pauldronsTier: 2, openAmount: 0.6, hasSideGear: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Field Satchel', values: { colorway: 'ranger_canvas', strapMode: 'tucked', pauldronsTier: 2, openAmount: 0.2, hasSideGear: true, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['traveler_leather_boots', 'aviator_brass_goggles', 'ranger_hooded_cloak', 'courier_dispatch_pouch'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeTaperedTube, makeLatheProfile, makeFaceted,
        mountPivotAtLocal, makeOffsetGroup, makeCanvasDecal, mountSurfaceDecal,
        inferEquipmentRoleProfile, evalWearableClearance, makeTorsoConformedStrap,
        registerStyleUpdater, markNamedPart, addSocket, addCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['heritage_leather', 'ranger_canvas', 'cyber_courier'], 'heritage_leather');
    const strapMode = pick(options.strapMode, ['worn', 'tucked'], 'worn');
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 1);
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const hasSideGear = options.hasSideGear !== undefined ? Boolean(options.hasSideGear) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, strapMode, pauldronsTier, openAmount, hasSideGear, nightMode, scale: S });

    const PALETTES = {
        heritage_leather: { body: '#8C522E', trim: '#542F19', cloth: '#C9B18A', metal: '#D4A24C', paper: '#F6E8CC', beacon: '#FF9E2C', ribbon: '#B83A3A' },
        ranger_canvas: { body: '#466A4A', trim: '#5C3D24', cloth: '#B9A682', metal: '#B89B5E', paper: '#F3E5C4', beacon: '#7DFF6B', ribbon: '#8C3B2B' },
        cyber_courier: { body: '#37404D', trim: '#232933', cloth: '#525E70', metal: '#B8C4D0', paper: '#DCE8F5', beacon: '#00E5FF', ribbon: '#2F6FD6' }
    };
    const pal = PALETTES[colorway] || PALETTES.heritage_leather;

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const clr = evalWearableClearance('backpack', { pauldronsTier, buildWidth: roleProfile.hostBuildWidth, fitClearance: 1.0 });

    const bagW = 0.36 * S;
    const bagH = 0.27 * S;
    const bagD = 0.128 * S;
    const backPadD = 0.022 * S;
    const bagBackZ = Math.max(0.018 * S, (clr.backClearZ || 0.018) * S);
    const swayY = 0.075 * S;

    const L = strictLayout({
        S,
        bagW,
        bagH,
        bagD,
        backPadD,
        bagBackZ,
        swayY,
        bagCenterY: -bagH * 0.48,
        bagCenterZ: bagD * 0.5 + 0.008 * S,
        flapThick: 0.018 * S,
        flapApronH: bagH * 0.64,
        flapOverhangW: bagW + 0.018 * S,
        cinchX: bagW * 0.27,
        rRivet: 0.0075 * S,
        rScroll: 0.024 * S,
        rLantern: 0.028 * S
    });

    const matBody = makeMat('mat_bag_body', 'primary_surface', {
        color: pal.body, roughness: 0.70, metalness: 0.03,
        microTexture: true, microKind: colorway === 'ranger_canvas' ? 'cloth_fold' : 'leather', weathering: 'subtle'
    });
    const matTrim = makeMat('mat_bag_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.76, metalness: 0.04,
        microTexture: true, microKind: 'leather', weathering: 'subtle'
    });
    const matCloth = makeMat('mat_bag_cloth', 'cloth_accent', {
        color: pal.cloth, roughness: 0.86, metalness: 0.02,
        microTexture: true, microKind: 'cloth_fold'
    });
    const matMetal = makeMat('mat_bag_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matPaper = makeMat('mat_bag_paper', 'wood_natural', {
        color: pal.paper, roughness: 0.82, metalness: 0.01, microTexture: true, microKind: 'cloth'
    });
    const matRibbon = makeMat('mat_bag_ribbon', 'cloth_accent', {
        color: pal.ribbon, roughness: 0.84, metalness: 0.02, microTexture: true, microKind: 'cloth'
    });
    const matGlass = makeMat('mat_bag_glass', 'glass_clear', {
        color: '#CFEFFF', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.44, depthWrite: false
    });
    const matBeacon = makeMat('mat_bag_beacon', 'emissive_core', {
        color: pal.beacon, roughness: 0.14, metalness: 0.12,
        emissive: pal.beacon, emissiveIntensity: nightMode ? 1.45 : 0.25,
        dayEmissive: pal.beacon, dayEmissiveIntensity: 0.25,
        nightEmissive: pal.beacon, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const matCrestDecal = makeCanvasDecal('mat_bag_crest_decal', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const r = w * 0.45;
        ctx.fillStyle = '#3B2314';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#E6B85C';
        ctx.lineWidth = w * 0.055;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.86, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = '#E6B85C';
        ctx.beginPath();
        ctx.moveTo(cx - r * 0.42, cy - r * 0.08);
        ctx.lineTo(cx + r * 0.42, cy - r * 0.08);
        ctx.lineTo(cx + r * 0.28, cy + r * 0.26);
        ctx.lineTo(cx - r * 0.28, cy + r * 0.26);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = '#FFF4D6';
        ctx.font = `bold ${Math.round(w * 0.16)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('POST', cx, cy - r * 0.34, w * 0.62);
    }, { size: 512, roughness: 0.52, metalness: 0.25, clipCircle: true });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.heritage_leather;
        if (matByName.mat_bag_body) matByName.mat_bag_body.color.set(p.body);
        if (matByName.mat_bag_trim) matByName.mat_bag_trim.color.set(p.trim);
        if (matByName.mat_bag_cloth) matByName.mat_bag_cloth.color.set(p.cloth);
        if (matByName.mat_bag_metal) matByName.mat_bag_metal.color.set(p.metal);
        if (matByName.mat_bag_paper) matByName.mat_bag_paper.color.set(p.paper);
        if (matByName.mat_bag_ribbon) matByName.mat_bag_ribbon.color.set(p.ribbon);
        if (matByName.mat_bag_beacon) {
            matByName.mat_bag_beacon.color.set(p.beacon);
            setDayEmissive(matByName.mat_bag_beacon, p.beacon, 0.25);
            setNightEmissive(matByName.mat_bag_beacon, p.beacon, 1.45);
        }
    });

    // 1. Stationary back-mount harness & anchors on animGroup (mounting face at z = 0)
    const backPad = markNamedPart(makeMesh(
        'back_cushion_pad',
        makeRoundedBox(L.bagW * 0.84, L.bagH * 0.82, L.backPadD, 0.008 * S, 2, 2.4),
        matTrim
    ));
    backPad.position.set(0, L.swayY + L.bagCenterY, L.backPadD * 0.5);
    animGroup.add(backPad);

    for (const ribY of [-0.065 * S, 0.0, 0.065 * S]) {
        const rib = makeMesh(
            `back_cushion_rib_${ribY > 0 ? 'top' : ribY < 0 ? 'bot' : 'mid'}`,
            makeRoundedBox(L.bagW * 0.70, 0.032 * S, 0.012 * S, 0.005 * S, 2, 2.3),
            matCloth
        );
        rib.position.set(0, L.swayY + L.bagCenterY + ribY, 0.006 * S);
        animGroup.add(rib);
    }

    const backNameplate = makeMesh('back_stitch_tab', makeRoundedBox(0.088 * S, 0.032 * S, 0.009 * S, 0.004 * S, 2, 2.3), matBody);
    backNameplate.position.set(0, L.swayY + L.bagCenterY + L.bagH * 0.34, 0.005 * S);
    animGroup.add(backNameplate);

    const anchorLPos = [-L.bagW * 0.45, L.swayY - 0.015 * S, L.bagBackZ + 0.022 * S];
    const anchorRPos = [L.bagW * 0.45, L.swayY + L.bagCenterY - L.bagH * 0.14, L.bagBackZ + 0.022 * S];
    for (const [tag, pos] of [['l', anchorLPos], ['r', anchorRPos]]) {
        const tab = makeMesh(`strap_anchor_tab_${tag}`, makeRoundedBox(0.036 * S, 0.044 * S, 0.028 * S, 0.007 * S, 2, 2.4), matTrim);
        tab.position.set(pos[0], pos[1], pos[2] - 0.006 * S);
        const dRing = makeMesh(`strap_dring_${tag}`, new THREE.TorusGeometry(0.018 * S, 0.0048 * S, 8, 16), matMetal);
        dRing.position.set(pos[0] + (tag === 'l' ? -0.014 * S : 0.014 * S), pos[1], pos[2] + 0.004 * S);
        dRing.rotation.y = Math.PI * 0.5;
        const rivet = makeMesh(`strap_anchor_rivet_${tag}`, new THREE.SphereGeometry(L.rRivet, 8, 6), matMetal);
        rivet.position.set(pos[0], pos[1], pos[2] + 0.008 * S);
        animGroup.add(tab, dRing, rivet);
    }

    if (strapMode === 'worn') {
        const strapGeo = makeTorsoConformedStrap(clr, anchorLPos, anchorRPos, {
            mode: 'cross_chest',
            strapWidth: 0.044 * S,
            strapThick: 0.011 * S,
            clearance: 0.014 * S,
            inBackMountSpace: true,
            zeroOrigin: false
        });
        const crossStrap = markNamedPart(makeMesh('cross_chest_strap', strapGeo, matCloth));
        animGroup.add(crossStrap);

        const padY = (clr.shoulderBridgeY || 0.24) * S;
        const shoulderPad = markNamedPart(makeMesh(
            'strap_shoulder_pad',
            makeRoundedBox(0.068 * S, 0.022 * S, 0.13 * S, 0.009 * S, 2, 2.4),
            matTrim
        ));
        shoulderPad.position.set(-Math.max(0.11 * S, (clr.torsoHalfW || 0.16) * 0.65 * S), padY + 0.012 * S, -(clr.torsoDepth || 0.22) * 0.42 * S);
        shoulderPad.rotation.set(0.12, -0.18, 0.22);
        animGroup.add(shoulderPad);

        const chestBuckle = makeMesh('strap_chest_buckle', makeRoundedBox(0.056 * S, 0.046 * S, 0.018 * S, 0.006 * S, 2, 2.4), matMetal);
        chestBuckle.position.set(0.015 * S, L.swayY - 0.03 * S, -(clr.torsoDepth || 0.24) * S - 0.024 * S);
        chestBuckle.rotation.z = -0.62;
        animGroup.add(chestBuckle);
    } else {
        const tuckedLoop = makeMesh(
            'strap_tucked_loop',
            makeTaperedTube([
                anchorLPos,
                [-L.bagW * 0.22, L.swayY + 0.032 * S, L.bagBackZ + 0.014 * S],
                [L.bagW * 0.18, L.swayY - 0.02 * S, L.bagBackZ + 0.014 * S],
                anchorRPos
            ], 0.014 * S, 16, 8, { profile: 'strap', aspect: 0.42, normalHint: [0, 0, 1] }),
            matCloth
        );
        animGroup.add(tuckedLoop);
    }

    // 2. Dynamic sway pivot for main satchel body (strict -4 deg X cap prevents WEARABLE_BACK_CLIP)
    const packSwayPivot = markNamedPart(mountPivotAtLocal('pack_sway_pivot', animGroup, [0, L.swayY, L.bagBackZ], {
        role: 'pack_sway',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['x', 'z'],
        limitsDeg: { x: [-4, 14], z: [-5, 5] }
    }));

    // Main open-top recessed satchel body (zero blind-sealed interior)
    const bagBody = markNamedPart(makeMesh(
        'satchel_main_body',
        makeRecessedPanel(L.bagW, L.bagH, L.bagD, 0.020 * S, L.bagH * 0.56, 0.014 * S, { upAxis: '+y' }),
        matBody
    ));
    bagBody.position.set(0, L.bagCenterY, L.bagCenterZ);
    packSwayPivot.add(bagBody);

    // Reinforced bottom leather boot & side welt trim
    const bottomBoot = makeMesh(
        'satchel_bottom_boot',
        makeRoundedBox(L.bagW + 0.014 * S, 0.044 * S, L.bagD + 0.014 * S, 0.012 * S, 2, 2.4),
        matTrim
    );
    bottomBoot.position.set(0, L.bagCenterY - L.bagH * 0.5 + 0.020 * S, L.bagCenterZ);
    packSwayPivot.add(bottomBoot);

    for (const [cx, cz, tag] of [
        [-1, 1, 'fl'], [1, 1, 'fr'], [-1, -1, 'bl'], [1, -1, 'br']
    ]) {
        const guard = makeMesh(
            `corner_guard_${tag}`,
            makeRoundedBox(0.046 * S, 0.048 * S, 0.040 * S, 0.010 * S, 2, 2.3),
            matMetal
        );
        guard.position.set(cx * (L.bagW * 0.5 - 0.010 * S), L.bagCenterY - L.bagH * 0.5 + 0.022 * S, L.bagCenterZ + cz * (L.bagD * 0.5 - 0.008 * S));
        packSwayPivot.add(guard);
    }

    // Twin front pleated utility pockets (visible beneath and below the flap)
    for (const [idx, sgn] of [-1, 1].entries()) {
        const tag = idx === 0 ? 'l' : 'r';
        const pocket = markNamedPart(makeMesh(
            `front_pocket_${tag}`,
            makeRoundedBox(L.bagW * 0.38, L.bagH * 0.56, 0.036 * S, 0.010 * S, 2, 2.4),
            matBody
        ));
        pocket.position.set(sgn * L.bagW * 0.24, L.bagCenterY - L.bagH * 0.14, L.bagCenterZ + L.bagD * 0.5 + 0.012 * S);
        const pocketTrim = makeMesh(
            `front_pocket_trim_${tag}`,
            makeRoundedBox(L.bagW * 0.39, 0.016 * S, 0.039 * S, 0.005 * S, 2, 2.3),
            matTrim
        );
        pocketTrim.position.set(sgn * L.bagW * 0.24, L.bagCenterY + L.bagH * 0.13, L.bagCenterZ + L.bagD * 0.5 + 0.013 * S);
        packSwayPivot.add(pocket, pocketTrim);

        // Lower cinch strap tail & brass stud on front face
        const lowerTail = makeMesh(
            `lower_cinch_tail_${tag}`,
            makeRoundedBox(0.030 * S, L.bagH * 0.34, 0.012 * S, 0.004 * S, 2, 2.3),
            matTrim
        );
        lowerTail.position.set(sgn * L.cinchX, L.bagCenterY - L.bagH * 0.24, L.bagCenterZ + L.bagD * 0.5 + 0.031 * S);
        const stud = makeMesh(`lower_clasp_stud_${tag}`, new THREE.CylinderGeometry(0.009 * S, 0.010 * S, 0.012 * S, 10), matMetal);
        stud.rotation.x = Math.PI * 0.5;
        stud.position.set(sgn * L.cinchX, L.bagCenterY - L.bagH * 0.16, L.bagCenterZ + L.bagD * 0.5 + 0.038 * S);
        packSwayPivot.add(lowerTail, stud);
    }

    // Interior cargo tucked inside recessed compartment (visible when flap opens)
    const interiorLiner = makeMesh(
        'interior_cloth_lining',
        makeRoundedBox(L.bagW - 0.044 * S, 0.018 * S, L.bagD - 0.044 * S, 0.004 * S, 2, 2.2),
        matCloth
    );
    interiorLiner.position.set(0, L.bagCenterY + L.bagH * 0.06, L.bagCenterZ);
    packSwayPivot.add(interiorLiner);

    const journal = markNamedPart(makeMesh(
        'interior_field_journal',
        makeRoundedBox(L.bagW * 0.46, L.bagH * 0.54, 0.026 * S, 0.005 * S, 2, 2.3),
        matTrim
    ));
    journal.position.set(-L.bagW * 0.18, L.bagCenterY + L.bagH * 0.26, L.bagCenterZ - 0.012 * S);
    journal.rotation.z = 0.06 + (rand() - 0.5) * 0.04;
    const journalPages = makeMesh(
        'interior_journal_pages',
        makeRoundedBox(L.bagW * 0.42, L.bagH * 0.50, 0.018 * S, 0.003 * S, 2, 2.2),
        matPaper
    );
    journalPages.position.set(-L.bagW * 0.18 + 0.005 * S, L.bagCenterY + L.bagH * 0.27, L.bagCenterZ - 0.012 * S);
    journalPages.rotation.z = journal.rotation.z;
    packSwayPivot.add(journal, journalPages);

    const envelope = makeMesh(
        'interior_dispatch_envelope',
        makeRoundedBox(L.bagW * 0.36, L.bagH * 0.44, 0.014 * S, 0.003 * S, 2, 2.2),
        matPaper
    );
    envelope.position.set(L.bagW * 0.18, L.bagCenterY + L.bagH * 0.28, L.bagCenterZ + 0.014 * S);
    envelope.rotation.set(-0.08, -0.05, -0.08 + (rand() - 0.5) * 0.04);
    const waxSeal = makeMesh('interior_envelope_seal', new THREE.CylinderGeometry(0.013 * S, 0.013 * S, 0.006 * S, 10), matRibbon);
    waxSeal.rotation.x = Math.PI * 0.5;
    waxSeal.position.set(0, 0.02 * S, 0.008 * S);
    envelope.add(waxSeal);
    packSwayPivot.add(envelope);

    // 3. Hinged front flap at upper-rear rim (Zeroed Rest Pose + makeOffsetGroup preview sink)
    const flapHingeY = L.bagCenterY + L.bagH * 0.5 + 0.002 * S;
    const flapHingeZ = L.bagCenterZ - L.bagD * 0.46;
    const flapLidPivot = markNamedPart(mountPivotAtLocal('flap_lid_pivot', packSwayPivot, [0, flapHingeY, flapHingeZ], {
        role: 'flap_lid',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['x'],
        limitsDeg: { x: [-110, 0] },
        defaultOpenRatio: openAmount
    }));

    const flapLidOffset = makeOffsetGroup(flapLidPivot, 'flap_lid_offset', {
        rot: [-openAmount * (Math.PI * 0.56), 0, 0]
    });

    const flapCrown = markNamedPart(makeMesh(
        'flap_top_crown',
        makeRoundedBox(L.flapOverhangW, L.flapThick + 0.008 * S, L.bagD + 0.024 * S, 0.010 * S, 2, 2.5),
        matBody
    ));
    flapCrown.position.set(0, 0.006 * S, L.bagD * 0.50);
    flapLidOffset.add(flapCrown);

    const flapApron = markNamedPart(makeMesh(
        'flap_front_apron',
        makeRoundedBox(L.flapOverhangW, L.flapApronH, L.flapThick, 0.010 * S, { segments: 2, smoothness: 2.5, taper: 0.94, taperAnchor: 'top' }),
        matBody
    ));
    flapApron.position.set(0, -L.flapApronH * 0.46, L.bagD + 0.016 * S);
    flapApron.rotation.x = -0.06;
    flapLidOffset.add(flapApron);

    const flapBottomEdge = makeMesh(
        'flap_edge_piping',
        makeRoundedBox(L.flapOverhangW * 0.96, 0.018 * S, L.flapThick + 0.008 * S, 0.006 * S, 2, 2.4),
        matTrim
    );
    flapBottomEdge.position.set(0, -L.flapApronH * 0.91, L.bagD + 0.021 * S);
    flapLidOffset.add(flapBottomEdge);

    // Mount 512px circular embossed courier crest on unobstructed front face of flap apron
    mountSurfaceDecal('courier_crest_decal', flapApron, matCrestDecal, [0.066 * S, 0.066 * S], {
        face: '+z',
        shape: 'circle',
        surfaceOffset: 0.0045,
        conformToSurface: 'auto',
        parent: flapLidOffset
    });

    // Twin buckle straps & chunky 1.8x brass roller buckles on flap
    for (const [idx, sgn] of [-1, 1].entries()) {
        const tag = idx === 0 ? 'l' : 'r';
        const topBelt = makeMesh(
            `flap_belt_top_${tag}`,
            makeRoundedBox(0.032 * S, 0.010 * S, L.bagD + 0.028 * S, 0.004 * S, 2, 2.3),
            matTrim
        );
        topBelt.position.set(sgn * L.cinchX, 0.017 * S, L.bagD * 0.50);
        const frontBelt = makeMesh(
            `flap_belt_front_${tag}`,
            makeRoundedBox(0.032 * S, L.flapApronH * 0.94, 0.012 * S, 0.004 * S, 2, 2.3),
            matTrim
        );
        frontBelt.position.set(sgn * L.cinchX, -L.flapApronH * 0.45, L.bagD + 0.026 * S);
        frontBelt.rotation.x = -0.06;

        const buckleFrame = markNamedPart(makeMesh(
            `flap_buckle_${tag}`,
            makeRecessedPanel(0.044 * S, 0.044 * S, 0.018 * S, 0.009 * S, 0.012 * S, 0.004 * S, { upAxis: '+z' }),
            matMetal
        ));
        buckleFrame.position.set(sgn * L.cinchX, -L.flapApronH * 0.78, L.bagD + 0.031 * S);
        const bucklePin = makeMesh(`flap_buckle_pin_${tag}`, new THREE.CylinderGeometry(0.0036 * S, 0.0036 * S, 0.036 * S, 8), matMetal);
        bucklePin.rotation.z = Math.PI * 0.5;
        bucklePin.position.set(sgn * L.cinchX, -L.flapApronH * 0.78, L.bagD + 0.036 * S);

        const topRivet = makeMesh(`flap_rivet_${tag}`, new THREE.SphereGeometry(L.rRivet, 8, 6), matMetal);
        topRivet.position.set(sgn * L.cinchX, 0.022 * S, L.bagD * 0.16);
        flapLidOffset.add(topBelt, frontBelt, buckleFrame, bucklePin, topRivet);
    }

    // Stitched top carry handle mounted on flap crown (zero sweep-arc collision)
    const handleArch = markNamedPart(makeMesh(
        'top_carry_handle',
        makeTaperedTube([
            [-0.072 * S, 0.014 * S, L.bagD * 0.48],
            [-0.056 * S, 0.056 * S, L.bagD * 0.48],
            [0.0, 0.064 * S, L.bagD * 0.48],
            [0.056 * S, 0.056 * S, L.bagD * 0.48],
            [0.072 * S, 0.014 * S, L.bagD * 0.48]
        ], [0.011 * S, 0.013 * S, 0.015 * S, 0.013 * S, 0.011 * S], 14, 8, { profile: 'strap', aspect: 0.65, normalHint: [0, 0, 1] }),
        matTrim
    ));
    flapLidOffset.add(handleArch);
    for (const [idx, sgn] of [-1, 1].entries()) {
        const tag = idx === 0 ? 'l' : 'r';
        const bracket = makeMesh(`handle_bracket_${tag}`, makeRoundedBox(0.024 * S, 0.016 * S, 0.030 * S, 0.005 * S, 2, 2.3), matMetal);
        bracket.position.set(sgn * 0.072 * S, 0.018 * S, L.bagD * 0.48);
        flapLidOffset.add(bracket);
    }

    // 4. Asymmetric Narrative Side Gear (scroll tube on -X, night-beacon lantern on +X)
    if (hasSideGear) {
        // Left side (-X): rolled parchment dispatch scroll held by twin leather loops
        const scrollTilt = (rand() - 0.5) * 0.06;
        const scrollX = -L.bagW * 0.5 - L.rScroll * 0.92;
        const scrollGeo = makeLatheProfile([
            [0, -0.092 * S],
            [L.rScroll * 0.88, -0.092 * S],
            [L.rScroll, -0.082 * S],
            [L.rScroll, 0.082 * S],
            [L.rScroll * 0.88, 0.092 * S],
            [0, 0.092 * S]
        ], 14);
        const scrollTube = markNamedPart(makeMesh('side_dispatch_scroll', scrollGeo, matPaper));
        scrollTube.position.set(scrollX, L.bagCenterY + 0.005 * S, L.bagCenterZ + 0.006 * S);
        scrollTube.rotation.set(0.08 + scrollTilt, 0, 0.05);
        packSwayPivot.add(scrollTube);

        for (const [idx, capY] of [-0.072 * S, 0.072 * S].entries()) {
            const cap = makeMesh(
                `side_scroll_cap_${idx}`,
                makeRoundedBox(L.rScroll * 2.15, 0.020 * S, L.rScroll * 2.15, 0.006 * S, 2, 2.4),
                matMetal
            );
            cap.position.set(0, capY, 0);
            scrollTube.add(cap);
        }
        const scrollTie = makeMesh('side_scroll_ribbon', new THREE.TorusGeometry(L.rScroll * 1.03, 0.0055 * S, 8, 16), matRibbon);
        scrollTie.rotation.x = Math.PI * 0.5;
        scrollTube.add(scrollTie);

        for (const [idx, loopY] of [-0.044 * S, 0.044 * S].entries()) {
            const loop = makeMesh(
                `side_scroll_loop_${idx}`,
                makeRoundedBox(L.rScroll * 2.4, 0.018 * S, L.rScroll * 2.35, 0.005 * S, 2, 2.3),
                matTrim
            );
            loop.position.set(scrollX + 0.008 * S, L.bagCenterY + loopY, L.bagCenterZ + 0.006 * S);
            packSwayPivot.add(loop);
        }

        // Right side (+X): miniature courier brass beacon lantern on carabiner
        const lanternX = L.bagW * 0.5 + L.rLantern * 1.15;
        const lanternY = L.bagCenterY - 0.012 * S;
        const carabiner = makeMesh('side_lantern_carabiner', new THREE.TorusGeometry(0.014 * S, 0.004 * S, 8, 14), matMetal);
        carabiner.position.set(lanternX - 0.006 * S, lanternY + 0.056 * S, L.bagCenterZ + 0.006 * S);
        packSwayPivot.add(carabiner);

        const lanternCap = makeMesh(
            'side_lantern_cap',
            makeLatheProfile([
                [0, 0.048 * S],
                [L.rLantern * 0.55, 0.042 * S],
                [L.rLantern * 1.12, 0.028 * S],
                [L.rLantern * 1.12, 0.020 * S],
                [0, 0.020 * S]
            ], 12),
            matMetal
        );
        lanternCap.position.set(lanternX, lanternY, L.bagCenterZ + 0.006 * S);

        const lanternBase = makeMesh(
            'side_lantern_base',
            makeLatheProfile([
                [0, -0.022 * S],
                [L.rLantern * 1.06, -0.022 * S],
                [L.rLantern * 1.06, -0.038 * S],
                [L.rLantern * 0.85, -0.044 * S],
                [0, -0.044 * S]
            ], 12),
            matMetal
        );
        lanternBase.position.copy(lanternCap.position);

        const lanternGlass = makeMesh(
            'side_lantern_glass',
            new THREE.CylinderGeometry(L.rLantern * 0.90, L.rLantern * 0.84, 0.046 * S, 12),
            matGlass,
            false
        );
        lanternGlass.position.set(lanternX, lanternY, L.bagCenterZ + 0.006 * S);

        const lanternCore = markNamedPart(makeMesh(
            'side_lantern_beacon_core',
            makeFaceted(new THREE.OctahedronGeometry(L.rLantern * 0.46, 0)),
            matBeacon,
            false
        ));
        lanternCore.position.set(lanternX, lanternY, L.bagCenterZ + 0.006 * S);

        packSwayPivot.add(lanternCap, lanternBase, lanternGlass, lanternCore);
    }

    // 5. Standard Sockets & Analytical Colliders
    addSocket('attach_root', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'backpack' });
    addSocket('interior_socket', packSwayPivot, [0, L.bagCenterY + L.bagH * 0.22, L.bagCenterZ], [0, 0, 0], { accepts: ['pickup', 'prop_small', 'tome'] });
    addSocket('top_stack', flapLidOffset, [0, 0.068 * S, L.bagD * 0.48], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addCollider({
        name: 'col_bag_body',
        type: 'box',
        parentNode: packSwayPivot,
        center: [0, L.bagCenterY, L.bagCenterZ],
        halfExtents: [L.bagW * 0.54, L.bagH * 0.54, L.bagD * 0.58],
        layer: 'equipment'
    });
    addCollider({
        name: 'col_back_mount',
        type: 'box',
        parentNode: animGroup,
        center: [0, L.swayY + L.bagCenterY, L.backPadD * 0.5],
        halfExtents: [L.bagW * 0.44, L.bagH * 0.44, Math.max(0.022 * S, L.backPadD * 0.8)],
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