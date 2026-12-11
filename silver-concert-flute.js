// Asset: silver_concert_flute | Pack: ecommerce_product | OpenPoly3D V1.0 Recipe
// Boehm-system concert flute on velvet-lined display plinth with French open-hole/plateau keys & B/C footjoint.
// Archetype: web3d_showcase (#9) | Rig: handheld_showcase | Pivot: bottom-center (auto-bottom)

export const meta = {
    id: 'silver_concert_flute',
    name: 'Silver Concert Flute',
    pack: 'ecommerce_product',
    archetype: 'web3d_showcase',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.68, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['web3d_showcase', 'musical_instrument', 'product_display'],
    sceneTags: ['flute', 'silver', 'concert', 'music', 'instrument', 'showcase', 'ecommerce', 'luxury'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'sterling_silver', options: ['sterling_silver', 'gold_concert', 'black_nickel'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        footjointType: { type: 'select', group: 'structure', default: 'b_foot', options: ['b_foot', 'c_foot'] },
        keyStyle: { type: 'select', group: 'structure', default: 'french_open_hole', options: ['french_open_hole', 'closed_plateau'] },
        hasPedestal: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Sterling B-Foot Open-Hole',
            values: { colorway: 'sterling_silver', accentColor: '', footjointType: 'b_foot', keyStyle: 'french_open_hole', hasPedestal: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact C-Foot Tabletop',
            values: { colorway: 'sterling_silver', accentColor: '', footjointType: 'c_foot', keyStyle: 'closed_plateau', hasPedestal: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand 14K Gold Showcase',
            values: { colorway: 'gold_concert', accentColor: '', footjointType: 'b_foot', keyStyle: 'french_open_hole', hasPedestal: true, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Black Nickel Gallery Night',
            values: { colorway: 'black_nickel', accentColor: '#00E5FF', footjointType: 'b_foot', keyStyle: 'closed_plateau', hasPedestal: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Gold C-Foot Studio Cradle',
            values: { colorway: 'gold_concert', accentColor: '#FF9E2C', footjointType: 'c_foot', keyStyle: 'french_open_hole', hasPedestal: false, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['concert_violin_showcase', 'grand_brass_trumpet', 'velvet_flute_case', 'orchestra_music_stand'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, lodSeg,
        inferSpatialPropRoleProfile, makeMat, makeMesh, makeStrutBetween,
        mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeCurvedPatch,
        makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['sterling_silver', 'gold_concert', 'black_nickel'], 'sterling_silver');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const footjointType = pick(options.footjointType, ['b_foot', 'c_foot'], 'b_foot');
    const keyStyle = pick(options.keyStyle, ['french_open_hole', 'closed_plateau'], 'french_open_hole');
    const hasPedestal = options.hasPedestal !== undefined ? Boolean(options.hasPedestal) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, footjointType, keyStyle, hasPedestal, nightMode, scale: S });

    const PALETTES = {
        sterling_silver: {
            body: '#DCE4EC',
            keys: '#E8EFF5',
            trim: '#D4A24C',
            plinth: '#523624',
            velvet: '#1E2C47',
            pad: '#F3E7CC',
            bore: '#181C22',
            glow: '#FFAD42'
        },
        gold_concert: {
            body: '#DFC078',
            keys: '#E4ECF2',
            trim: '#C9963B',
            plinth: '#262930',
            velvet: '#6E202E',
            pad: '#F6ECD4',
            bore: '#171513',
            glow: '#FF9E2C'
        },
        black_nickel: {
            body: '#3C4450',
            keys: '#DCE5EE',
            trim: '#B8C4D0',
            plinth: '#C8C1B4',
            velvet: '#1D493B',
            pad: '#EFE3C6',
            bore: '#12151A',
            glow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.sterling_silver;
    const glowHex = resolveHex(accentColor, pal.glow);

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const isBFoot = footjointType === 'b_foot';
    const isOpenHole = keyStyle === 'french_open_hole';
    const headLen = 0.36 * S;
    const bodyLen = 0.56 * S;
    const footLen = (isBFoot ? 0.28 : 0.21) * S;
    const totalLen = headLen + bodyLen + footLen;
    const halfL = totalLen * 0.5;

    const L = strictLayout({
        S,
        headLen,
        bodyLen,
        footLen,
        totalLen,
        halfL,
        xHeadStart: -halfL,
        xHeadEnd: -halfL + headLen,
        xBodyEnd: -halfL + headLen + bodyLen,
        xFootEnd: halfL,
        rTube: 0.0235 * S,
        rCrown: 0.027 * S,
        rKey: 0.0215 * S,
        rPad: 0.0175 * S,
        rRod: 0.0046 * S,
        rPost: 0.0052 * S,
        rRoller: 0.0068 * S,
        plinthW: totalLen * 0.92,
        plinthH: 0.095 * S,
        plinthD: 0.30 * S,
        fluteY: hasPedestal ? 0.27 * S : 0.088 * S,
        standXLeft: -halfL + headLen + 0.06 * S,
        standXRight: -halfL + headLen + bodyLen - 0.06 * S
    });

    const matBody = makeMat('mat_flute_body', 'primary_surface', {
        color: pal.body, roughness: 0.18, metalness: 0.56, hdrMetalness: 0.94, hdrClearcoat: 0.35, hdrClearcoatRoughness: 0.10
    });
    const matKeys = makeMat('mat_flute_keys', 'metal_hardware', {
        color: pal.keys, roughness: 0.22, metalness: 0.55, hdrMetalness: 0.92, hdrClearcoat: 0.28, hdrClearcoatRoughness: 0.12
    });
    const matTrim = makeMat('mat_flute_trim', 'metal_hardware', {
        color: pal.trim, roughness: 0.25, metalness: 0.54, hdrMetalness: 0.88
    });
    const matPlinth = makeMat('mat_flute_plinth', 'wood_natural', {
        color: pal.plinth, roughness: 0.72, metalness: 0.03, microKind: 'wood'
    });
    const matVelvet = makeMat('mat_flute_velvet', 'cloth_accent', {
        color: pal.velvet, roughness: 0.88, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matPad = makeMat('mat_flute_pad', 'secondary_trim', {
        color: pal.pad, roughness: 0.86, metalness: 0.02, microKind: 'cloth'
    });
    const matBore = makeMat('mat_flute_bore', 'secondary_trim', {
        color: pal.bore, roughness: 0.90, metalness: 0.04
    });
    const matGlow = makeMat('mat_flute_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.12,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.12,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.sterling_silver;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_flute_body) matByName.mat_flute_body.color.set(p.body);
        if (matByName.mat_flute_keys) matByName.mat_flute_keys.color.set(p.keys);
        if (matByName.mat_flute_trim) matByName.mat_flute_trim.color.set(p.trim);
        if (matByName.mat_flute_plinth) matByName.mat_flute_plinth.color.set(p.plinth);
        if (matByName.mat_flute_velvet) matByName.mat_flute_velvet.color.set(p.velvet);
        if (matByName.mat_flute_pad) matByName.mat_flute_pad.color.set(p.pad);
        if (matByName.mat_flute_glow) {
            matByName.mat_flute_glow.color.set(g);
            setDayEmissive(matByName.mat_flute_glow, g, 0.12);
            setNightEmissive(matByName.mat_flute_glow, g, 1.45);
        }
    });

    const segRadial = lodSeg(24, 14);
    const segSmall = lodSeg(14, 10);
    const segTiny = lodSeg(10, 6);

    // ---- 1. Display Pedestal or Low Tabletop Cradles ----
    let plinthMesh = null;
    if (hasPedestal) {
        plinthMesh = markNamedPart(makeMesh(
            'flute_display_plinth',
            makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.022 * S, 3, roleProfile.smoothness),
            matPlinth
        ));
        plinthMesh.position.set(0, L.plinthH * 0.5 + 0.014 * S, 0);
        animGroup.add(plinthMesh);

        const footGeo = makeLatheProfile([
            [0, 0], [0.024 * S, 0], [0.028 * S, 0.008 * S], [0.022 * S, 0.018 * S], [0, 0.018 * S]
        ], segSmall);
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const foot = makeMesh(`flute_plinth_foot_${sx > 0 ? 'r' : 'l'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matTrim);
                foot.position.set(sx * (L.plinthW * 0.43), 0, sz * (L.plinthD * 0.36));
                animGroup.add(foot);
            }
        }
        footGeo.dispose();

        const velvetTray = markNamedPart(makeMesh(
            'flute_velvet_tray',
            makeRecessedPanel(L.plinthW * 0.88, 0.026 * S, L.plinthD * 0.72, 0.022 * S, 0.014 * S, 0.006 * S, { upAxis: '+y' }),
            matVelvet
        ));
        velvetTray.position.set(0, L.plinthH + 0.014 * S + 0.004 * S, 0);
        animGroup.add(velvetTray);

        const ledStrip = makeMesh(
            'flute_gallery_led_strip',
            makeRoundedBox(L.plinthW * 0.78, 0.008 * S, 0.012 * S, 0.003 * S, 2, 2.4),
            matGlow,
            false
        );
        ledStrip.position.set(0, L.plinthH + 0.022 * S, L.plinthD * 0.28);
        animGroup.add(ledStrip);

        const rearPlate = makeMesh(
            'flute_rear_trim_plate',
            makeRecessedPanel(L.plinthW * 0.44, L.plinthH * 0.54, 0.018 * S, 0.012 * S, 0.008 * S, 0.004 * S),
            matTrim
        );
        rearPlate.rotation.y = Math.PI;
        rearPlate.position.set(0, L.plinthH * 0.5 + 0.014 * S, -L.plinthD * 0.5 - 0.002 * S);
        animGroup.add(rearPlate);

        const plaqueBezel = markNamedPart(makeMesh(
            'flute_plaque_bezel',
            makeRoundedBox(0.28 * S, 0.056 * S, 0.020 * S, 0.007 * S, 2, 2.5),
            matTrim
        ));
        mountOnBounds(plaqueBezel, plinthMesh, '+z', 0.008 * S, [0, 0, 0], animGroup);

        const matPlaque = makeCanvasDecal('mat_flute_plaque_decal', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#14171E';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = pal.trim;
            ctx2d.lineWidth = 6;
            ctx2d.strokeRect(10, 10, w - 20, h - 20);
            ctx2d.fillStyle = '#F5EFE2';
            ctx2d.font = 'bold 34px Georgia, serif';
            ctx2d.textAlign = 'center';
            ctx2d.textBaseline = 'middle';
            ctx2d.fillText('CONCERT FLUTE', w * 0.5, h * 0.38, w - 56);
            ctx2d.fillStyle = pal.trim;
            ctx2d.font = '600 20px sans-serif';
            ctx2d.fillText(isBFoot ? 'BOEHM B-FOOT · 925 SILVER' : 'BOEHM C-FOOT · 925 SILVER', w * 0.5, h * 0.72, w - 56);
        }, {
            width: 512, height: 128, roughness: 0.26, metalness: 0.20,
            dayEmissive: glowHex, dayEmissiveIntensity: 0.05,
            nightEmissive: glowHex, nightEmissiveIntensity: 0.65, nightUseAccent: true
        });
        mountSurfaceDecal('flute_plaque_face', plaqueBezel, matPlaque, [0.248 * S, 0.040 * S], {
            face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
        });

        // Twin brass stanchions + velvet U-cradles supporting the flute tube
        const postBaseY = L.plinthH + 0.018 * S;
        const cradleBotY = L.fluteY - L.rTube - 0.014 * S;
        const postH = Math.max(0.06 * S, cradleBotY - postBaseY + 0.016 * S);
        const stanchionGeo = makeLatheProfile([
            [0, 0], [0.032 * S, 0], [0.032 * S, 0.014 * S], [0.020 * S, 0.026 * S],
            [0.012 * S, 0.045 * S], [0.010 * S, postH * 0.72], [0.016 * S, postH * 0.88],
            [0.014 * S, postH], [0, postH]
        ], segSmall);

        for (const [idx, sx] of [L.standXLeft, L.standXRight].entries()) {
            const tag = idx === 0 ? 'l' : 'r';
            const post = markNamedPart(makeMesh(`flute_stand_post_${tag}`, stanchionGeo, matTrim));
            post.position.set(sx, postBaseY - 0.008 * S, 0);
            animGroup.add(post);

            const cradleBase = makeMesh(
                `flute_cradle_saddle_${tag}`,
                makeRoundedBox(0.042 * S, 0.018 * S, L.rTube * 2.55, 0.007 * S, 2, 2.4),
                matVelvet
            );
            cradleBase.position.set(sx, L.fluteY - L.rTube - 0.006 * S, 0);
            animGroup.add(cradleBase);

            for (const sz of [-1, 1]) {
                const prong = makeMesh(
                    `flute_cradle_prong_${tag}_${sz > 0 ? 'f' : 'b'}`,
                    makeRoundedBox(0.038 * S, 0.036 * S, 0.014 * S, 0.005 * S, 2, 2.4),
                    matVelvet
                );
                prong.position.set(sx, L.fluteY - L.rTube * 0.25, sz * (L.rTube + 0.006 * S));
                prong.rotation.x = sz * -0.18;
                animGroup.add(prong);
            }
        }
        stanchionGeo.dispose();
    } else {
        // Low-profile velvet-lined tabletop cradle blocks
        for (const [idx, sx] of [L.standXLeft, L.standXRight].entries()) {
            const tag = idx === 0 ? 'l' : 'r';
            const block = markNamedPart(makeMesh(
                `flute_table_cradle_${tag}`,
                makeRoundedBox(0.062 * S, L.fluteY - L.rTube + 0.004 * S, 0.115 * S, 0.012 * S, 2, 2.5),
                matPlinth
            ));
            block.position.set(sx, (L.fluteY - L.rTube + 0.004 * S) * 0.5, 0);
            animGroup.add(block);

            const pad = makeMesh(
                `flute_table_pad_${tag}`,
                makeRoundedBox(0.052 * S, 0.014 * S, L.rTube * 2.5, 0.005 * S, 2, 2.4),
                matVelvet
            );
            pad.position.set(sx, L.fluteY - L.rTube - 0.002 * S, 0);
            animGroup.add(pad);

            for (const sz of [-1, 1]) {
                const cheek = makeMesh(
                    `flute_table_cheek_${tag}_${sz > 0 ? 'f' : 'b'}`,
                    makeRoundedBox(0.048 * S, 0.032 * S, 0.014 * S, 0.005 * S, 2, 2.4),
                    matVelvet
                );
                cheek.position.set(sx, L.fluteY - L.rTube * 0.25, sz * (L.rTube + 0.006 * S));
                animGroup.add(cheek);
            }
        }
    }

    // ---- 2. Zeroed Flute Root Pivot & Presentation Tilt Offset ----
    const flutePivot = markNamedPart(mountPivotAtLocal('flute_pivot', animGroup, [0, L.fluteY, 0], {
        role: 'showcase_hero', order: 'YXZ', axes: ['x', 'y'],
        limitsDeg: { x: [-25, 25], y: [-180, 180] }
    }));
    const fluteHost = makeOffsetGroup(flutePivot, 'flute_tilt_offset', { rot: [0.24, 0, 0] });

    // ---- 3. Headjoint (Crown, Parabolic Tube, Embouchure Riser, Lip Plate, Tenon Ferrule) ----
    const headGeo = makeLatheProfile([
        [0, 0],
        [L.rTube * 0.86, 0],
        [L.rTube * 0.89, L.headLen * 0.20],
        [L.rTube * 0.94, L.headLen * 0.55],
        [L.rTube, L.headLen * 0.88],
        [L.rTube * 1.07, L.headLen * 0.90],
        [L.rTube * 1.07, L.headLen],
        [0, L.headLen]
    ], segRadial);
    const headTube = markNamedPart(makeMesh('flute_headjoint_tube', headGeo, matBody));
    headTube.rotation.z = -Math.PI * 0.5;
    headTube.position.set(L.xHeadStart, 0, 0);
    fluteHost.add(headTube);

    const crownLen = 0.048 * S;
    const crownGeo = makeLatheProfile([
        [0, 0],
        [L.rTube * 0.96, 0],
        [L.rCrown, crownLen * 0.22],
        [L.rCrown * 0.92, crownLen * 0.45],
        [L.rCrown * 0.78, crownLen * 0.72],
        [L.rCrown * 0.48, crownLen * 0.92],
        [0, crownLen]
    ], segRadial);
    const crownMesh = markNamedPart(makeMesh('flute_head_crown', crownGeo, matBody));
    crownMesh.rotation.z = Math.PI * 0.5;
    crownMesh.position.set(L.xHeadStart + 0.004 * S, 0, 0);
    fluteHost.add(crownMesh);

    const crownRing = makeMesh(
        'flute_crown_accent_ring',
        new THREE.TorusGeometry(L.rTube * 0.94, 0.0042 * S, segTiny, segRadial),
        matTrim
    );
    crownRing.rotation.y = Math.PI * 0.5;
    crownRing.position.set(L.xHeadStart + 0.002 * S, 0, 0);
    fluteHost.add(crownRing);

    // Embouchure riser + contoured lip plate + dark blow-hole
    const xEmb = L.xHeadStart + L.headLen * 0.34;
    const embRiser = makeMesh(
        'flute_embouchure_riser',
        makeRoundedBox(0.036 * S, 0.020 * S, 0.026 * S, 0.005 * S, 2, 2.4),
        matTrim
    );
    embRiser.position.set(xEmb, L.rTube * 0.84, 0);
    fluteHost.add(embRiser);

    const lipPlateGeo = makeCurvedPatch(0.088 * S, 0.052 * S, 0.007 * S, 0.004 * S, 0.010 * S, { segX: 12, segY: 8, oval: 0.92 });
    const lipPlate = markNamedPart(makeMesh('flute_lip_plate', lipPlateGeo, matKeys));
    lipPlate.rotation.x = -Math.PI * 0.5;
    lipPlate.position.set(xEmb, L.rTube + 0.012 * S, 0);
    fluteHost.add(lipPlate);

    const embHole = makeMesh(
        'flute_embouchure_hole',
        makeRoundedBox(0.028 * S, 0.006 * S, 0.020 * S, 0.005 * S, 2, 2.5),
        matBore,
        false
    );
    embHole.position.set(xEmb, L.rTube + 0.0155 * S, 0);
    fluteHost.add(embHole);

    // Head-to-Body engraved ferrule collar
    const ferruleGeo = makeLatheProfile([
        [0, 0], [L.rTube * 1.13, 0], [L.rTube * 1.16, 0.007 * S],
        [L.rTube * 1.16, 0.024 * S], [L.rTube * 1.13, 0.031 * S], [0, 0.031 * S]
    ], segRadial);
    const headFerrule = markNamedPart(makeMesh('flute_head_ferrule', ferruleGeo, matTrim));
    headFerrule.rotation.z = -Math.PI * 0.5;
    headFerrule.position.set(L.xHeadEnd - 0.012 * S, 0, 0);
    fluteHost.add(headFerrule);

    // ---- 4. Main Body Tube & Footjoint Tube ----
    const bodyGeo = makeLatheProfile([
        [0, 0], [L.rTube, 0], [L.rTube, L.bodyLen], [0, L.bodyLen]
    ], segRadial);
    const bodyTube = markNamedPart(makeMesh('flute_body_tube', bodyGeo, matBody));
    bodyTube.rotation.z = -Math.PI * 0.5;
    bodyTube.position.set(L.xHeadEnd - 0.004 * S, 0, 0);
    fluteHost.add(bodyTube);

    const footFerrule = makeMesh('flute_foot_ferrule', ferruleGeo, matTrim);
    footFerrule.rotation.z = -Math.PI * 0.5;
    footFerrule.position.set(L.xBodyEnd - 0.012 * S, 0, 0);
    fluteHost.add(footFerrule);
    ferruleGeo.dispose();

    const footGeo = makeLatheProfile([
        [0, 0],
        [L.rTube * 1.05, 0],
        [L.rTube * 1.05, 0.022 * S],
        [L.rTube, 0.026 * S],
        [L.rTube, L.footLen - 0.018 * S],
        [L.rTube * 1.10, L.footLen - 0.014 * S],
        [L.rTube * 1.10, L.footLen],
        [0, L.footLen]
    ], segRadial);
    const footTube = markNamedPart(makeMesh('flute_footjoint_tube', footGeo, matBody));
    footTube.rotation.z = -Math.PI * 0.5;
    footTube.position.set(L.xBodyEnd - 0.004 * S, 0, 0);
    fluteHost.add(footTube);

    // Dark interior bore cap on +X bell end
    const boreCap = makeMesh(
        'flute_foot_bore_cap',
        new THREE.CylinderGeometry(L.rTube * 0.82, L.rTube * 0.82, 0.006 * S, segSmall),
        matBore,
        false
    );
    boreCap.rotation.z = -Math.PI * 0.5;
    boreCap.position.set(L.xFootEnd - 0.003 * S, 0, 0);
    fluteHost.add(boreCap);

    // ---- 5. Boehm Keywork: Ribs, Posts, Rods & Sculpted Keys ----
    const rodY = L.rTube + 0.018 * S;
    const rodZ = -L.rTube * 0.78;
    const bodyRibStart = L.xHeadEnd + 0.042 * S;
    const bodyRibEnd = L.xBodyEnd - 0.032 * S;
    const bodyRibLen = bodyRibEnd - bodyRibStart;

    const mainRib = markNamedPart(makeMesh(
        'flute_body_key_rib',
        makeRoundedBox(bodyRibLen, 0.008 * S, 0.012 * S, 0.003 * S, 2, 2.3),
        matBody
    ));
    mainRib.position.set((bodyRibStart + bodyRibEnd) * 0.5, L.rTube * 0.76, rodZ * 0.82);
    fluteHost.add(mainRib);

    const mainRod = markNamedPart(makeMesh(
        'flute_main_hinge_rod',
        new THREE.CylinderGeometry(L.rRod, L.rRod, bodyRibLen + 0.02 * S, segTiny),
        matKeys
    ));
    mainRod.rotation.z = -Math.PI * 0.5;
    mainRod.position.set((bodyRibStart + bodyRibEnd) * 0.5, rodY, rodZ);
    fluteHost.add(mainRod);

    // Secondary front trill rod
    const trillRodStart = L.xHeadEnd + bodyLen * 0.44;
    const trillRodEnd = L.xBodyEnd - 0.04 * S;
    const trillRod = makeMesh(
        'flute_trill_rod',
        new THREE.CylinderGeometry(L.rRod * 0.78, L.rRod * 0.78, trillRodEnd - trillRodStart, segTiny),
        matTrim
    );
    trillRod.rotation.z = -Math.PI * 0.5;
    trillRod.position.set((trillRodStart + trillRodEnd) * 0.5, rodY - 0.006 * S, L.rTube * 0.88);
    fluteHost.add(trillRod);

    // Key posts supporting main hinge rod
    const postGeo = new THREE.CylinderGeometry(L.rPost * 0.75, L.rPost * 1.1, 0.028 * S, segTiny);
    const postXs = [
        bodyRibStart + 0.015 * S,
        bodyRibStart + bodyRibLen * 0.26,
        bodyRibStart + bodyRibLen * 0.52,
        bodyRibStart + bodyRibLen * 0.76,
        bodyRibEnd - 0.015 * S
    ];
    for (const [i, px] of postXs.entries()) {
        const post = makeMesh(`flute_body_post_${i + 1}`, postGeo, matKeys);
        post.position.set(px, L.rTube * 0.95, rodZ * 0.92);
        post.rotation.x = -0.35;
        fluteHost.add(post);
    }

    // Shared key geometries
    const chimneyGeo = new THREE.CylinderGeometry(L.rPad * 0.98, L.rPad * 1.06, 0.014 * S, segSmall);
    const padGeo = new THREE.CylinderGeometry(L.rPad * 0.95, L.rPad * 0.95, 0.006 * S, segSmall);
    const solidCupGeo = makeLatheProfile([
        [0, 0], [L.rKey, 0], [L.rKey, 0.006 * S], [L.rKey * 0.86, 0.010 * S], [0, 0.011 * S]
    ], segSmall);
    const openRingGeo = new THREE.TorusGeometry(L.rKey * 0.74, L.rKey * 0.27, segTiny, segSmall);
    const openHoleCoreGeo = new THREE.CylinderGeometry(L.rKey * 0.44, L.rKey * 0.44, 0.005 * S, segSmall);

    const addToneKey = (name, xPos, zOff, keyScale, allowOpenHole) => {
        const ks = keyScale || 1.0;
        const yChimney = L.rTube + 0.002 * S;
        const yPad = L.rTube + 0.010 * S;
        const yCup = L.rTube + 0.013 * S;

        const chimney = makeMesh(`${name}_chimney`, chimneyGeo, matBody);
        chimney.scale.set(ks, 1, ks);
        chimney.position.set(xPos, yChimney, zOff);
        fluteHost.add(chimney);

        const pad = makeMesh(`${name}_pad`, padGeo, matPad);
        pad.scale.set(ks, 1, ks);
        pad.position.set(xPos, yPad, zOff);
        fluteHost.add(pad);

        if (isOpenHole && allowOpenHole) {
            const ring = makeMesh(`${name}_ring`, openRingGeo, matKeys);
            ring.rotation.x = Math.PI * 0.5;
            ring.scale.set(ks, ks, 1);
            ring.position.set(xPos, yCup + 0.004 * S, zOff);
            fluteHost.add(ring);

            const core = makeMesh(`${name}_aperture`, openHoleCoreGeo, matBore, false);
            core.scale.set(ks, 1, ks);
            core.position.set(xPos, yCup + 0.002 * S, zOff);
            fluteHost.add(core);
        } else {
            const cup = makeMesh(`${name}_cup`, solidCupGeo, matKeys);
            cup.scale.set(ks, 1, ks);
            cup.position.set(xPos, yCup, zOff);
            fluteHost.add(cup);
        }

        makeStrutBetween(
            `${name}_arm`,
            [xPos, yCup + 0.004 * S, zOff],
            [xPos, rodY, rodZ],
            [0.0036 * S, 0.0042 * S],
            matKeys,
            { embed: 0.004 * S, radialSeg: segTiny, parent: fluteHost }
        );
    };

    // 8 primary Boehm body keys (C, B, A, Offset-G1, Offset-G2, F, E, D)
    const bodyKeys = [
        { id: 'flute_key_c', u: 0.12, zOff: 0, s: 0.86, open: false },
        { id: 'flute_key_b', u: 0.22, zOff: 0, s: 0.96, open: true },
        { id: 'flute_key_a', u: 0.33, zOff: 0, s: 1.00, open: true },
        { id: 'flute_key_g1', u: 0.44, zOff: 0.007 * S, s: 1.02, open: true },
        { id: 'flute_key_g2', u: 0.54, zOff: 0.007 * S, s: 1.00, open: false },
        { id: 'flute_key_f', u: 0.66, zOff: 0, s: 1.02, open: true },
        { id: 'flute_key_e', u: 0.77, zOff: 0, s: 1.04, open: true },
        { id: 'flute_key_d', u: 0.88, zOff: 0, s: 1.06, open: true }
    ];
    for (const k of bodyKeys) {
        addToneKey(k.id, L.xHeadEnd + L.bodyLen * k.u, k.zOff, k.s, k.open);
    }

    // Iconic asymmetric G# left-pinky spatula extending toward +Z
    const xGSharp = L.xHeadEnd + L.bodyLen * 0.50;
    const gSharpLever = markNamedPart(makeMesh(
        'flute_gsharp_spatula',
        makeRoundedBox(0.036 * S, 0.007 * S, 0.022 * S, 0.003 * S, 2, 2.4),
        matKeys
    ));
    gSharpLever.position.set(xGSharp, L.rTube + 0.011 * S, L.rTube + 0.018 * S);
    gSharpLever.rotation.y = 0.22;
    fluteHost.add(gSharpLever);
    makeStrutBetween(
        'flute_gsharp_arm',
        [xGSharp, L.rTube + 0.011 * S, L.rTube + 0.012 * S],
        [xGSharp, rodY, rodZ],
        [0.0034 * S, 0.0038 * S],
        matKeys,
        { embed: 0.004 * S, radialSeg: segTiny, parent: fluteHost }
    );

    // Front trill touch paddles (D and D# trill keys)
    for (const [idx, uTrill] of [0.71, 0.83].entries()) {
        const tx = L.xHeadEnd + L.bodyLen * uTrill;
        const paddle = makeMesh(
            `flute_trill_paddle_${idx + 1}`,
            makeRoundedBox(0.024 * S, 0.006 * S, 0.014 * S, 0.0025 * S, 2, 2.4),
            matTrim
        );
        paddle.position.set(tx, L.rTube + 0.008 * S, L.rTube + 0.014 * S);
        fluteHost.add(paddle);
    }

    // Rear Briccialdi Bb & B thumb paddles on -Z side (back_34 detail)
    const xThumb = L.xHeadEnd + L.bodyLen * 0.28;
    const thumbB = markNamedPart(makeMesh(
        'flute_thumb_b_paddle',
        makeRoundedBox(0.040 * S, 0.008 * S, 0.022 * S, 0.0035 * S, 2, 2.4),
        matKeys
    ));
    thumbB.position.set(xThumb, -0.004 * S, -(L.rTube + 0.016 * S));
    thumbB.rotation.x = 0.32;
    fluteHost.add(thumbB);

    const thumbBb = makeMesh(
        'flute_thumb_bb_paddle',
        makeRoundedBox(0.026 * S, 0.008 * S, 0.020 * S, 0.0035 * S, 2, 2.4),
        matTrim
    );
    thumbBb.position.set(xThumb - 0.032 * S, -0.006 * S, -(L.rTube + 0.015 * S));
    thumbBb.rotation.x = 0.32;
    fluteHost.add(thumbBb);

    makeStrutBetween(
        'flute_thumb_linkage',
        [xThumb, -0.004 * S, -(L.rTube + 0.010 * S)],
        [xThumb, rodY, rodZ],
        [0.0034 * S, 0.0038 * S],
        matKeys,
        { embed: 0.004 * S, radialSeg: segTiny, parent: fluteHost }
    );

    // ---- 6. Footjoint Keywork (C-foot vs B-foot with rollers & gizmo key) ----
    const footRibStart = L.xBodyEnd + 0.032 * S;
    const footRibEnd = L.xFootEnd - 0.034 * S;
    const footRibLen = footRibEnd - footRibStart;

    const footRod = markNamedPart(makeMesh(
        'flute_foot_hinge_rod',
        new THREE.CylinderGeometry(L.rRod * 0.92, L.rRod * 0.92, footRibLen + 0.016 * S, segTiny),
        matKeys
    ));
    footRod.rotation.z = -Math.PI * 0.5;
    footRod.position.set((footRibStart + footRibEnd) * 0.5, rodY - 0.002 * S, rodZ);
    fluteHost.add(footRod);

    for (const [idx, px] of [footRibStart + 0.010 * S, footRibEnd - 0.010 * S].entries()) {
        const fPost = makeMesh(`flute_foot_post_${idx + 1}`, postGeo, matKeys);
        fPost.position.set(px, L.rTube * 0.95, rodZ * 0.92);
        fPost.rotation.x = -0.35;
        fluteHost.add(fPost);
    }

    const footKeys = isBFoot
        ? [
            { id: 'flute_foot_key_eb', u: 0.26, s: 1.02 },
            { id: 'flute_foot_key_cs', u: 0.52, s: 1.06 },
            { id: 'flute_foot_key_c', u: 0.78, s: 1.08 }
        ]
        : [
            { id: 'flute_foot_key_eb', u: 0.34, s: 1.02 },
            { id: 'flute_foot_key_c', u: 0.72, s: 1.06 }
        ];
    for (const fk of footKeys) {
        addToneKey(fk.id, L.xBodyEnd + L.footLen * fk.u, 0, fk.s, false);
    }

    // Right-pinky D# spatula + C#/C/B roller cluster
    const xCluster = L.xBodyEnd + 0.055 * S;
    const ebSpatula = markNamedPart(makeMesh(
        'flute_foot_eb_spatula',
        makeRoundedBox(0.036 * S, 0.008 * S, 0.022 * S, 0.0035 * S, 2, 2.4),
        matKeys
    ));
    ebSpatula.position.set(xCluster, L.rTube + 0.008 * S, L.rTube + 0.015 * S);
    fluteHost.add(ebSpatula);

    const rollerGeo = new THREE.CylinderGeometry(L.rRoller, L.rRoller, 0.026 * S, segSmall);
    const rollerCount = isBFoot ? 3 : 2;
    for (let i = 0; i < rollerCount; i++) {
        const rx = xCluster + 0.026 * S + i * 0.018 * S;
        const roller = makeMesh(`flute_foot_roller_${i + 1}`, rollerGeo, i === 0 ? matTrim : matKeys);
        roller.rotation.x = Math.PI * 0.5;
        roller.position.set(rx, L.rTube + 0.004 * S - i * 0.003 * S, L.rTube + 0.016 * S);
        fluteHost.add(roller);
    }
    rollerGeo.dispose();

    if (isBFoot) {
        const gizmoKey = makeMesh(
            'flute_foot_gizmo_key',
            makeRoundedBox(0.020 * S, 0.007 * S, 0.014 * S, 0.003 * S, 2, 2.4),
            matTrim
        );
        gizmoKey.position.set(xCluster + 0.072 * S, L.rTube + 0.010 * S, L.rTube + 0.006 * S);
        fluteHost.add(gizmoKey);
    }

    postGeo.dispose();
    chimneyGeo.dispose();
    padGeo.dispose();
    solidCupGeo.dispose();
    openRingGeo.dispose();
    openHoleCoreGeo.dispose();

    // ---- 7. Sockets & Colliders ----
    addSocket('label_anchor', animGroup, [0, L.fluteY + L.rTube + 0.14 * S, 0], [0, 0, 0], {
        accepts: ['vfx_status']
    });

    addAutoCollider(flutePivot, { name: 'col_flute_body', type: 'box', parentNode: flutePivot, layer: 'prop' });
    if (plinthMesh) {
        addAutoCollider(plinthMesh, { name: 'col_flute_plinth', type: 'box', parentNode: animGroup, layer: 'prop' });
    }

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'auto-bottom',
        rigMetrics: {}
    });
}