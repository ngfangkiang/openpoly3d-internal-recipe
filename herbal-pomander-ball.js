// Asset: herbal_pomander_ball | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Filigree apothecary herbal pomander sphere with botanical potpourri core, hinged clasp, and optional cradle stand + silk tassel.

export const meta = {
    id: 'herbal_pomander_ball',
    name: 'Herbal Pomander Ball',
    pack: 'loot_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.24, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'consumable_relic', 'aromatic_vessel'],
    sceneTags: ['pomander', 'herbal', 'apothecary', 'alchemy', 'botanical', 'loot', 'pickup', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        blend: { type: 'select', group: 'style', default: 'lavender_sage', options: ['lavender_sage', 'citrus_clove', 'moon_mint'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        sphereRadius: { type: 'number', group: 'proportion', default: 0.145, min: 0.115, max: 0.18, step: 0.005 },
        ribCount: { type: 'number', group: 'structure', default: 6, min: 4, max: 8, step: 2 },
        hasTasselAndStand: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Apothecary Pomander',
            values: { blend: 'lavender_sage', accentColor: '', sphereRadius: 0.145, ribCount: 6, hasTasselAndStand: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Pocket Clove Orb',
            values: { blend: 'citrus_clove', accentColor: '', sphereRadius: 0.12, ribCount: 4, hasTasselAndStand: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Royal Censer Pomander',
            values: { blend: 'moon_mint', accentColor: '', sphereRadius: 0.175, ribCount: 8, hasTasselAndStand: true, nightMode: false, scale: 1.2 }
        },
        night_or_state: {
            label: 'Glowing Night Incense',
            values: { blend: 'moon_mint', accentColor: '#00E5FF', sphereRadius: 0.15, ribCount: 6, hasTasselAndStand: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Bare Clove Sphere',
            values: { blend: 'citrus_clove', accentColor: '#FF9E2C', sphereRadius: 0.16, ribCount: 8, hasTasselAndStand: false, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['apothecary_mortar_pestle', 'dried_herb_bundle', 'brass_incense_censer', 'alchemist_vial_rack'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, rand, strictLayout, inferPropVfxRoleProfile,
        makeMat, makeMesh, makeLatheProfile, makeTaperedTube, makeRoundedBox, makeSmoothBlob, makeStrutBetween,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        makeCanvasDecal, mountSurfaceDecal, mountPivotAtLocal, makeSkinnedTube,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const blend = pick(options.blend, ['lavender_sage', 'citrus_clove', 'moon_mint'], 'lavender_sage');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const sphereRadius = clamp(options.sphereRadius, 0.115, 0.18, 0.145);
    const ribCount = clampInt(options.ribCount, 4, 8, 6);
    const ribEven = ribCount % 2 === 0 ? ribCount : ribCount - 1;
    const hasTasselAndStand = options.hasTasselAndStand !== undefined ? Boolean(options.hasTasselAndStand) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ blend, accentColor, sphereRadius, ribCount: ribEven, hasTasselAndStand, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, rarity: 'epic'
    });

    const PALETTES = {
        lavender_sage: {
            shell: '#4F6D5A', metal: '#D4A24C', herb: '#5B7A4A', blossom: '#9B72CF',
            cloth: '#7A4E9E', wood: '#6E4726', ember: '#FF9E2C', seal: '#C93B4B'
        },
        citrus_clove: {
            shell: '#8F4A2E', metal: '#DF9B48', herb: '#6B5232', blossom: '#E88B38',
            cloth: '#B83C3A', wood: '#5A3A22', ember: '#FFAE38', seal: '#B52E3A'
        },
        moon_mint: {
            shell: '#355A6B', metal: '#B8C4D0', herb: '#3B8C6E', blossom: '#6AD4B8',
            cloth: '#2F6FD6', wood: '#4D3B32', ember: '#00E5FF', seal: '#2F6FD6'
        }
    };
    const pal = PALETTES[blend] || PALETTES.lavender_sage;
    const emberHex = resolveHex(accentColor, pal.ember);

    const rSphere = sphereRadius * S;
    const standH = hasTasselAndStand ? 0.088 * S : 0.018 * S;
    const L = strictLayout({
        S,
        rSphere,
        rCore: rSphere * 0.78,
        standH,
        centerY: standH + rSphere,
        rFoot: rSphere * 0.56,
        rStand: rSphere * 0.84,
        finialH: 0.072 * S,
        rBail: 0.026 * S,
        ribCount: ribEven,
        hasTasselAndStand
    });

    const matShell = makeMat('mat_pomander_shell', 'primary_surface', {
        color: pal.shell, roughness: 0.44, metalness: 0.12, weathering: roleProfile.weatheringPreset
    });
    const matBrass = makeMat('mat_pomander_brass', 'metal_hardware', {
        color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matHerb = makeMat('mat_pomander_herb', 'organic_skin', {
        color: pal.herb, roughness: 0.88, metalness: 0.0, microKind: 'bark', aoMode: 'warm'
    });
    const matBlossom = makeMat('mat_pomander_blossom', 'secondary_trim', {
        color: pal.blossom, roughness: 0.72, metalness: 0.02, aoMode: 'warm'
    });
    const matWood = makeMat('mat_pomander_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.74, metalness: 0.02, microKind: 'wood'
    });
    const matCloth = makeMat('mat_pomander_cloth', 'cloth_accent', {
        color: pal.cloth, roughness: 0.78, metalness: 0.0, microKind: 'cloth_fold'
    });
    const matParchment = makeMat('mat_pomander_parchment', 'secondary_trim', {
        color: '#EFE4C8', roughness: 0.82, metalness: 0.0, microKind: 'cloth'
    });
    const matEmber = makeMat('mat_pomander_ember', 'emissive_core', {
        color: emberHex, roughness: 0.12, metalness: 0.15,
        emissive: emberHex, emissiveIntensity: nightMode ? 1.45 : 0.28,
        dayEmissive: emberHex, dayEmissiveIntensity: 0.28,
        nightEmissive: emberHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const matCrestDecal = makeCanvasDecal('mat_pomander_crest_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = pal.seal;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.46, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#FFF6E5';
        ctx.lineWidth = w * 0.045;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.37, 0, Math.PI * 2);
        ctx.stroke();
        ctx.strokeStyle = '#FFF6E5';
        ctx.lineWidth = w * 0.032;
        ctx.beginPath();
        ctx.moveTo(w * 0.5, h * 0.76);
        ctx.lineTo(w * 0.5, h * 0.24);
        ctx.stroke();
        for (const [ly, dir] of [[0.36, 1], [0.48, -1], [0.58, 1], [0.64, -1]]) {
            ctx.fillStyle = '#FFF6E5';
            ctx.beginPath();
            ctx.ellipse(w * (0.5 + dir * 0.11), h * ly, w * 0.09, h * 0.045, dir * -0.55, 0, Math.PI * 2);
            ctx.fill();
        }
    }, { size: 256, roughness: 0.38, metalness: 0.08, clipCircle: true, transparent: true });

    const matTagDecal = makeCanvasDecal('mat_pomander_tag_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#F5EAD0';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#7A5434';
        ctx.lineWidth = 8;
        ctx.strokeRect(12, 12, w - 24, h - 24);
        ctx.fillStyle = '#4A3220';
        ctx.font = 'bold 34px serif';
        ctx.textAlign = 'center';
        ctx.fillText('HERBA', w * 0.5, h * 0.36, w - 40);
        ctx.font = '24px serif';
        ctx.fillText('NO. IV', w * 0.5, h * 0.56, w - 40);
        ctx.strokeStyle = '#5B7A4A';
        ctx.lineWidth = 6;
        ctx.beginPath();
        ctx.moveTo(w * 0.28, h * 0.74);
        ctx.quadraticCurveTo(w * 0.5, h * 0.66, w * 0.72, h * 0.74);
        ctx.stroke();
    }, { width: 256, height: 320, roughness: 0.80, metalness: 0.0, transparent: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.blend] || PALETTES.lavender_sage;
        const g = rHex(applied.accentColor, p.ember);
        if (matByName.mat_pomander_shell) matByName.mat_pomander_shell.color.set(p.shell);
        if (matByName.mat_pomander_brass) matByName.mat_pomander_brass.color.set(p.metal);
        if (matByName.mat_pomander_herb) matByName.mat_pomander_herb.color.set(p.herb);
        if (matByName.mat_pomander_blossom) matByName.mat_pomander_blossom.color.set(p.blossom);
        if (matByName.mat_pomander_cloth) matByName.mat_pomander_cloth.color.set(p.cloth);
        if (matByName.mat_pomander_wood) matByName.mat_pomander_wood.color.set(p.wood);
        if (matByName.mat_pomander_ember) {
            matByName.mat_pomander_ember.color.set(g);
            setDayEmissive(matByName.mat_pomander_ember, g, 0.28);
            setNightEmissive(matByName.mat_pomander_ember, g, 1.45);
        }
    });

    const evalOuterR = (y) => {
        const dy = clamp((y - L.centerY) / L.rSphere, -1, 1, 0);
        return L.rSphere * Math.sqrt(Math.max(0.02, 1 - dy * dy));
    };

    const yBot = L.centerY - L.rSphere;
    const yTop = L.centerY + L.rSphere;

    // 1. Foot collar and optional apothecary cradle stand
    const footCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, yBot - 0.018 * S],
        [L.rFoot, yBot - 0.018 * S],
        [L.rFoot * 1.04, yBot - 0.004 * S],
        [L.rFoot * 0.90, yBot + 0.016 * S],
        [0, yBot + 0.016 * S]
    ], 18));
    animGroup.add(markNamedPart(makeMesh('pomander_base_collar', footCollarGeo, matBrass)));
    footCollarGeo.dispose();

    if (L.hasTasselAndStand) {
        const standBaseGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0],
            [L.rStand, 0],
            [L.rStand * 0.96, 0.020 * S],
            [L.rStand * 0.78, 0.032 * S],
            [L.rStand * 0.56, 0.036 * S],
            [0, 0.036 * S]
        ], 20));
        animGroup.add(markNamedPart(makeMesh('pomander_stand_base', standBaseGeo, matWood)));
        standBaseGeo.dispose();

        const standRimGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [L.rStand * 0.88, 0.012 * S],
            [L.rStand * 1.02, 0.012 * S],
            [L.rStand * 1.02, 0.022 * S],
            [L.rStand * 0.88, 0.022 * S]
        ], 20));
        animGroup.add(makeMesh('pomander_stand_brass_rim', standRimGeo, matBrass));
        standRimGeo.dispose();

        for (let i = 0; i < 3; i++) {
            const a = (i / 3) * Math.PI * 2 + Math.PI / 6;
            const sx = Math.sin(a), cz = Math.cos(a);
            const rBaseLeg = L.rStand * 0.72;
            const rMidLeg = L.rStand * 0.92;
            const rTopLeg = L.rFoot * 0.88;
            const legGeo = makeTaperedTube([
                [sx * rBaseLeg, 0.018 * S, cz * rBaseLeg],
                [sx * rMidLeg, L.standH * 0.54, cz * rMidLeg],
                [sx * rTopLeg, yBot + 0.008 * S, cz * rTopLeg]
            ], [0.012 * S, 0.010 * S, 0.009 * S], 10, 8, { profile: 'round' });
            animGroup.add(makeMesh(`pomander_stand_leg_${i + 1}`, legGeo, matBrass));
            legGeo.dispose();
        }
    }

    // 2. Inner aromatic potpourri core under core_pivot
    const corePivot = mountPivotAtLocal('core_pivot', animGroup, [0, L.centerY, 0], {
        role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 6, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    });

    const coreGeo = makeSmoothBlob(L.rCore, { wSeg: 14, hSeg: 10, amp: 0.08, freq: 3.2, seed: 19 });
    corePivot.add(markNamedPart(makeMesh('pomander_herb_core', coreGeo, matHerb)));
    coreGeo.dispose();

    const blossomGeo = makeSmoothBlob(0.022 * S, { wSeg: 8, hSeg: 6, amp: 0.14, freq: 2.8, scaleY: 0.72, seed: 41 });
    for (let i = 0; i < 6; i++) {
        const a = (i / 6) * Math.PI * 2 + 0.25;
        const elev = (i % 2 === 0 ? 0.16 : -0.14) + (rand() - 0.5) * 0.08;
        const rPos = L.rCore * 0.94;
        const b = makeMesh(`pomander_herb_blossom_${i + 1}`, blossomGeo, matBlossom);
        b.position.set(Math.sin(a) * Math.cos(elev) * rPos, Math.sin(elev) * rPos, Math.cos(a) * Math.cos(elev) * rPos);
        b.rotation.set((rand() - 0.5) * 0.4, a, (rand() - 0.5) * 0.4);
        corePivot.add(b);
    }
    blossomGeo.dispose();

    const emberGeo = new THREE.SphereGeometry(0.016 * S, 8, 6);
    for (let i = 0; i < 4; i++) {
        const a = (i / 4) * Math.PI * 2 + Math.PI * 0.25;
        const ey = (i % 2 === 0 ? 0.018 : -0.016) * S;
        const eMesh = makeMesh(`pomander_ember_bead_${i + 1}`, emberGeo, matEmber, false);
        eMesh.position.set(Math.sin(a) * L.rCore * 0.96, ey, Math.cos(a) * L.rCore * 0.96);
        corePivot.add(eMesh);
    }
    emberGeo.dispose();

    // 3. Lower & upper glazed filigree hemisphere bowls (leaving open aromatic waist band)
    const buildShellCapPts = (isUpper) => {
        const pts = [];
        const steps = 6;
        const thetaStart = isUpper ? 0.44 : Math.PI - 0.44;
        const thetaEnd = isUpper ? 0.0 : Math.PI;
        const rInnerScale = 0.88;
        for (let i = 0; i <= steps; i++) {
            const t = i / steps;
            const th = thetaStart + (thetaEnd - thetaStart) * t;
            const r = Math.max(0, Math.sin(th) * L.rSphere);
            const y = L.centerY + Math.cos(th) * L.rSphere;
            pts.push([r, y]);
        }
        for (let i = steps; i >= 0; i--) {
            const t = i / steps;
            const th = thetaStart + (thetaEnd - thetaStart) * t;
            const r = Math.max(0, Math.sin(th) * L.rSphere * rInnerScale);
            const y = L.centerY + Math.cos(th) * L.rSphere * rInnerScale;
            pts.push([r, y]);
        }
        return pts;
    };

    const lowerShellGeo = makeLatheProfile(buildShellCapPts(false), 20);
    animGroup.add(markNamedPart(makeMesh('pomander_lower_shell', lowerShellGeo, matShell)));
    lowerShellGeo.dispose();

    const upperShellGeo = makeLatheProfile(buildShellCapPts(true), 20);
    animGroup.add(markNamedPart(makeMesh('pomander_upper_shell', upperShellGeo, matShell)));
    upperShellGeo.dispose();

    // 4. Equatorial brass lock band, front hinged clasp (+Z), and rear hinge barrel (-Z)
    const eqBandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rSphere * 0.96, L.centerY - 0.015 * S],
        [L.rSphere * 1.05, L.centerY - 0.013 * S],
        [L.rSphere * 1.06, L.centerY],
        [L.rSphere * 1.05, L.centerY + 0.013 * S],
        [L.rSphere * 0.96, L.centerY + 0.015 * S]
    ], 22));
    animGroup.add(markNamedPart(makeMesh('pomander_equator_band', eqBandGeo, matBrass)));
    eqBandGeo.dispose();

    const claspPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.064 * S, 0.018 * S, 0.006 * S, 2, 2.3));
    const claspPlate = markNamedPart(makeMesh('pomander_clasp_plate', claspPlateGeo, matBrass));
    claspPlate.position.set(0, L.centerY, L.rSphere * 1.03);
    animGroup.add(claspPlate);
    claspPlateGeo.dispose();

    mountSurfaceDecal('pomander_clasp_crest_decal', claspPlate, matCrestDecal, [0.036 * S, 0.036 * S], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: animGroup
    });

    const claspGemGeo = new THREE.SphereGeometry(0.011 * S, 10, 8);
    const claspGem = makeMesh('pomander_clasp_gem', claspGemGeo, matEmber, false);
    claspGem.position.set(0, L.centerY + 0.034 * S, L.rSphere * 1.045);
    animGroup.add(claspGem);
    claspGemGeo.dispose();

    const rearHingeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.026 * S, 0.022 * S, 0.006 * S, 2, 2.3));
    const rearHinge = markNamedPart(makeMesh('pomander_rear_hinge_barrel', rearHingeGeo, matBrass));
    rearHinge.position.set(0, L.centerY, -L.rSphere * 1.03);
    animGroup.add(rearHinge);
    rearHingeGeo.dispose();

    const rearPinGeo = makeLatheProfile([
        [0, -0.028 * S], [0.007 * S, -0.028 * S], [0.007 * S, 0.028 * S], [0, 0.028 * S]
    ], 10);
    const rearPin = makeMesh('pomander_rear_hinge_pin', rearPinGeo, matBrass);
    rearPin.rotation.z = Math.PI * 0.5;
    rearPin.position.set(0, L.centerY, -L.rSphere * 1.048);
    animGroup.add(rearPin);
    rearPinGeo.dispose();

    // 5. Meridian filigree ribs, equatorial rivets, and top-down aroma rosettes
    const rosetteGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [0.018 * S, 0], [0.020 * S, 0.008 * S], [0.010 * S, 0.012 * S], [0, 0.010 * S]
    ], 10));
    const rivetGeo = new THREE.SphereGeometry(0.0085 * S, 8, 6);

    for (let i = 0; i < L.ribCount; i++) {
        const ang = ((i + 0.5) / L.ribCount) * Math.PI * 2;
        const sx = Math.sin(ang);
        const cz = Math.cos(ang);
        const ribPts = [];
        for (let k = 0; k <= 8; k++) {
            const t = k / 8;
            const y = yBot + 0.006 * S + t * (L.rSphere * 2 - 0.012 * S);
            const r = evalOuterR(y) + 0.007 * S;
            ribPts.push([sx * r, y, cz * r]);
        }
        const ribGeo = makeTaperedTube(ribPts, 0.008 * S, 12, 6, { profile: 'strap' });
        animGroup.add(makeMesh(`pomander_cage_rib_${i + 1}`, ribGeo, matBrass));
        ribGeo.dispose();

        const rivet = makeMesh(`pomander_equator_rivet_${i + 1}`, rivetGeo, matBrass);
        rivet.position.set(sx * (L.rSphere * 1.062), L.centerY, cz * (L.rSphere * 1.062));
        animGroup.add(rivet);

        const rosTh = 0.56;
        const rosR = L.rSphere * 1.01;
        const rosette = makeMesh(`pomander_vent_rosette_${i + 1}`, rosetteGeo, matBrass);
        rosette.position.set(
            sx * Math.sin(rosTh) * rosR,
            L.centerY + Math.cos(rosTh) * rosR,
            cz * Math.sin(rosTh) * rosR
        );
        rosette.lookAt(
            sx * Math.sin(rosTh) * (rosR + 0.2),
            L.centerY + Math.cos(rosTh) * (rosR + 0.2),
            cz * Math.sin(rosTh) * (rosR + 0.2)
        );
        rosette.rotateX(Math.PI * 0.5);
        animGroup.add(rosette);
    }
    rosetteGeo.dispose();
    rivetGeo.dispose();

    // 6. Top crown finial and suspension bail ring
    const crownGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, yTop - 0.012 * S],
        [L.rSphere * 0.42, yTop - 0.012 * S],
        [L.rSphere * 0.38, yTop + 0.008 * S],
        [L.rSphere * 0.20, yTop + 0.024 * S],
        [L.rSphere * 0.24, yTop + 0.042 * S],
        [L.rSphere * 0.12, yTop + L.finialH],
        [0, yTop + L.finialH]
    ], 16));
    animGroup.add(markNamedPart(makeMesh('pomander_crown_finial', crownGeo, matBrass)));
    crownGeo.dispose();

    const bailPts = [];
    for (let i = 0; i < 16; i++) {
        const a = (i / 16) * Math.PI * 2;
        bailPts.push([Math.cos(a) * L.rBail, yTop + L.finialH + L.rBail * 0.85 + Math.sin(a) * L.rBail, 0]);
    }
    const bailGeo = makeTaperedTube(bailPts, 0.0065 * S, 16, 8, { closed: true });
    animGroup.add(markNamedPart(makeMesh('pomander_bail_ring', bailGeo, matBrass)));
    bailGeo.dispose();

    // 7. Optional side silk tassel (skinned chain) and hanging botanical apothecary tag
    if (L.hasTasselAndStand) {
        const sideGapAng = Math.floor(L.ribCount * 0.25) * ((Math.PI * 2) / L.ribCount);
        const tx = Math.sin(sideGapAng);
        const tz = Math.cos(sideGapAng);
        const rLug = L.rSphere + 0.022 * S;
        const lugPos = [tx * rLug, L.centerY + 0.006 * S, tz * rLug];

        makeStrutBetween('pomander_tassel_lug', [tx * L.rSphere * 0.98, L.centerY + 0.006 * S, tz * L.rSphere * 0.98], lugPos, 0.006 * S, matBrass, { embed: 0.006 * S, parent: animGroup });

        const tasselBellGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, -0.018 * S], [0.015 * S, -0.018 * S], [0.010 * S, 0], [0, 0.006 * S]
        ], 12));
        const tasselBell = makeMesh('pomander_tassel_bell', tasselBellGeo, matBrass);
        tasselBell.position.set(lugPos[0], lugPos[1] - 0.004 * S, lugPos[2]);
        animGroup.add(tasselBell);
        tasselBellGeo.dispose();

        const tasselPivot = mountPivotAtLocal('tassel_pivot', animGroup, [lugPos[0], lugPos[1] - 0.018 * S, lugPos[2]], {
            role: 'cloth_chain', kind: 'rigid_pivot', order: 'XYZ', axes: ['x', 'z'],
            limitsDeg: { x: [-25, 25], z: [-25, 25] }
        });
        const tasselDrop = Math.min(0.115 * S, L.centerY - 0.055 * S);
        makeSkinnedTube('pomander_silk_tassel', [
            [0, 0, 0],
            [tx * 0.008 * S, -tasselDrop * 0.35, tz * 0.008 * S],
            [tx * 0.012 * S, -tasselDrop * 0.72, tz * 0.012 * S],
            [tx * 0.006 * S, -tasselDrop, tz * 0.006 * S]
        ], [0.008 * S, 0.013 * S, 0.016 * S, 0.011 * S], matCloth, {
            boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, pinRoot: true, tubularSeg: 10, radialSeg: 8
        });

        const tagAng = -sideGapAng;
        const gx = Math.sin(tagAng);
        const gz = Math.cos(tagAng);
        const rTag = L.rSphere + 0.024 * S;
        const tagAnchor = [gx * rTag, L.centerY + 0.006 * S, gz * rTag];
        makeStrutBetween('pomander_tag_cord', [gx * L.rSphere * 0.98, L.centerY + 0.006 * S, gz * L.rSphere * 0.98], [tagAnchor[0], tagAnchor[1] - 0.014 * S, tagAnchor[2]], 0.0035 * S, matCloth, { embed: 0.006 * S, parent: animGroup });

        const tagGeo = makeRoundedBox(0.008 * S, 0.068 * S, 0.048 * S, 0.003 * S, 1, 2.3);
        const tagMesh = markNamedPart(makeMesh('pomander_apothecary_tag', tagGeo, matParchment));
        tagMesh.position.set(tagAnchor[0], tagAnchor[1] - 0.046 * S, tagAnchor[2]);
        tagMesh.rotation.y = Math.atan2(gx, gz) - Math.PI * 0.5;
        animGroup.add(tagMesh);
        tagGeo.dispose();

        mountSurfaceDecal('pomander_tag_script_decal', tagMesh, matTagDecal, [0.040 * S, 0.056 * S], {
            face: '-x', shape: 'rect', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: animGroup
        });
    }

    addSocket('pickup_center', animGroup, [0, L.centerY, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_pomander_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'pickup' });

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