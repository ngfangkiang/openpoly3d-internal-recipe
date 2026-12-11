// Asset: cozy_knit_beanie | Pack: wearables_accessory_pack | OpenPoly3D V1.0 Recipe
// Vinyl-Chibi Chunky Ribbed Knit Beanie with Host-Clearance Cavity, Swaying Pom-Pom & Optional Earflaps
export const meta = {
    id: 'cozy_knit_beanie',
    name: 'Cozy Knit Beanie',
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
        hairOcclusion: 'flatten_crown'
    },
    affordances: ['equippable_head', 'foldable_earflaps', 'swaying_pom'],
    sceneTags: ['beanie', 'hat', 'wearable', 'winter', 'cozy', 'chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 35, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'crimson_nordic', options: ['crimson_nordic', 'forest_pine', 'midnight_cyber', 'butter_cream'] },
        fitClearance: { type: 'number', group: 'proportion', default: 1.0, min: 0.95, max: 1.15, step: 0.05 },
        foldAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        hasPomPom: { type: 'boolean', group: 'structure', default: true },
        hasEarflaps: { type: 'boolean', group: 'structure', default: false },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Nordic Crimson Pom', values: { colorway: 'crimson_nordic', fitClearance: 1.0, foldAmount: 0.0, hasPomPom: true, hasEarflaps: false, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Minimal Fisherman', values: { colorway: 'forest_pine', fitClearance: 0.95, foldAmount: 0.6, hasPomPom: false, hasEarflaps: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Cozy Winter Earflap', values: { colorway: 'butter_cream', fitClearance: 1.15, foldAmount: 0.2, hasPomPom: true, hasEarflaps: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Midnight Glow Beanie', values: { colorway: 'midnight_cyber', fitClearance: 1.05, foldAmount: 0.4, hasPomPom: true, hasEarflaps: false, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Ranger Earflap Cap', values: { colorway: 'forest_pine', fitClearance: 1.0, foldAmount: 0.8, hasPomPom: false, hasEarflaps: true, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['knit_winter_scarf', 'aviator_snow_goggles', 'cozy_parka_backpack', 'golden_vinyl_ranger'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, strictLayout, rand,
        makeMat, makeMesh, makeGroup, makeOffsetGroup, mountPivotAtLocal,
        makeRoundedBox, makeLatheProfile, makeTaperedTube, makeBeveledExtrude, makeSmoothBlob, makeFaceted,
        makeCanvasDecal, mountSurfaceDecal, inferEquipmentRoleProfile, evalWearableClearance,
        registerStyleUpdater, markNamedPart, addSocket, addCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['crimson_nordic', 'forest_pine', 'midnight_cyber', 'butter_cream'], 'crimson_nordic');
    const fitClearance = clamp(options.fitClearance, 0.95, 1.15, 1.0);
    const foldAmount = clamp(options.foldAmount, 0.0, 1.0, 0.0);
    const hasPomPom = options.hasPomPom !== undefined ? Boolean(options.hasPomPom) : true;
    const hasEarflaps = options.hasEarflaps !== undefined ? Boolean(options.hasEarflaps) : false;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, fitClearance, foldAmount, hasPomPom, hasEarflaps, nightMode, scale: S });

    const PALETTES = {
        crimson_nordic: { primary: '#C93B4B', cuff: '#8E2534', stripe: '#FFF6E5', fleece: '#4A3836', leather: '#8C5832', brass: '#D4A24C', enamel: '#FF9E2C' },
        forest_pine: { primary: '#2E6F40', cuff: '#1E4C2C', stripe: '#E2C285', fleece: '#363C38', leather: '#6E4726', brass: '#D4A24C', enamel: '#56A846' },
        midnight_cyber: { primary: '#2F4878', cuff: '#1E2D4C', stripe: '#8FD3F4', fleece: '#2A303C', leather: '#3A414A', brass: '#B8C4D0', enamel: '#00E5FF' },
        butter_cream: { primary: '#EDE0C8', cuff: '#D6BE9B', stripe: '#C93B4B', fleece: '#5A4A3E', leather: '#9C6B3F', brass: '#D4A24C', enamel: '#FF3B6B' }
    };
    const pal = PALETTES[colorway] || PALETTES.crimson_nordic;

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const clr = evalWearableClearance('hat', {
        headH: 0.42,
        fitClearance,
        buildWidth: roleProfile.hostBuildWidth,
        hairVolume: 1.04
    });

    const rInnerXVal = Math.max(0.165, clr.innerRx || 0.185 * fitClearance) * S;
    const rInnerZVal = Math.max(0.160, clr.innerRz || 0.180 * fitClearance) * S;
    const crownClearYVal = Math.max(0.135, clr.crownClearY || 0.145 * fitClearance) * S;

    const L = strictLayout({
        S,
        rInnerX: rInnerXVal,
        rInnerZ: rInnerZVal,
        rzRatio: rInnerZVal / rInnerXVal,
        wallThick: 0.022 * S,
        rDomeX: rInnerXVal + 0.028 * S,
        rCuffX: rInnerXVal + 0.044 * S,
        cuffBotY: -0.024 * S,
        cuffTopY: 0.068 * S,
        cuffMidY: 0.022 * S,
        crownInnerTopY: crownClearYVal + 0.036 * S,
        crownTopY: crownClearYVal + 0.064 * S,
        rPom: 0.056 * S,
        earflapLen: 0.118 * S,
        earflapW: 0.072 * S,
        cordLen: 0.105 * S
    });

    const matPrimary = makeMat('mat_knit_primary', 'primary_surface', {
        color: pal.primary, roughness: 0.88, metalness: 0.02, microKind: 'cloth_fold', aoMode: 'warm', weathering: 'subtle'
    });
    const matCuff = makeMat('mat_knit_cuff', 'cloth_accent', {
        color: pal.cuff, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold', aoMode: 'warm', weathering: 'subtle'
    });
    const matStripe = makeMat('mat_knit_stripe', 'cloth_accent', {
        color: pal.stripe, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold', aoMode: 'warm'
    });
    const matFleece = makeMat('mat_fleece_liner', 'secondary_trim', {
        color: pal.fleece, roughness: 0.91, metalness: 0.0, microKind: 'cloth', aoMode: 'warm'
    });
    const matLeather = makeMat('mat_leather_patch', 'secondary_trim', {
        color: pal.leather, roughness: 0.68, metalness: 0.04, microKind: 'leather', aoMode: 'warm'
    });
    const matBrass = makeMat('mat_brass_hardware', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
    });
    const matEnamel = makeMat('mat_enamel_glow', 'emissive_core', {
        color: pal.enamel, roughness: 0.14, metalness: 0.12,
        emissive: pal.enamel, emissiveIntensity: nightMode ? 1.35 : 0.15,
        dayEmissive: pal.enamel, dayEmissiveIntensity: 0.15,
        nightEmissive: pal.enamel, nightEmissiveIntensity: 1.35,
        nightUseAccent: true
    });

    const matPatchDecal = makeCanvasDecal('mat_patch_decal', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.strokeStyle = '#FFF6E5';
        ctx2d.lineWidth = 8;
        ctx2d.strokeRect(14, 14, w - 28, h - 28);
        ctx2d.beginPath();
        ctx2d.moveTo(46, h - 42);
        ctx2d.lineTo(w * 0.36, 42);
        ctx2d.lineTo(w * 0.56, h - 42);
        ctx2d.lineTo(w * 0.72, 58);
        ctx2d.lineTo(w - 46, h - 42);
        ctx2d.closePath();
        ctx2d.fillStyle = '#FFF6E5';
        ctx2d.fill();
        ctx2d.fillStyle = '#D4A24C';
        ctx2d.beginPath();
        ctx2d.arc(w * 0.72, 38, 12, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.fillStyle = '#FFF6E5';
        ctx2d.font = 'bold 26px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('NORD', w * 0.5, h - 18, w - 48);
    }, { width: 256, height: 160, roughness: 0.62, metalness: 0.04, transparent: true });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.crimson_nordic;
        if (matByName.mat_knit_primary) matByName.mat_knit_primary.color.set(p.primary);
        if (matByName.mat_knit_cuff) matByName.mat_knit_cuff.color.set(p.cuff);
        if (matByName.mat_knit_stripe) matByName.mat_knit_stripe.color.set(p.stripe);
        if (matByName.mat_fleece_liner) matByName.mat_fleece_liner.color.set(p.fleece);
        if (matByName.mat_leather_patch) matByName.mat_leather_patch.color.set(p.leather);
        if (matByName.mat_brass_hardware) matByName.mat_brass_hardware.color.set(p.brass);
        if (matByName.mat_enamel_glow) {
            matByName.mat_enamel_glow.color.set(p.enamel);
            setDayEmissive(matByName.mat_enamel_glow, p.enamel, 0.15);
            setNightEmissive(matByName.mat_enamel_glow, p.enamel, 1.35);
        }
    });

    const evalDomeOuterR = (u) => {
        const t = clamp(u, 0, 1, 0);
        const y = L.cuffTopY - 0.010 * S + t * (L.crownTopY - (L.cuffTopY - 0.010 * S));
        const r = L.rDomeX * Math.pow(Math.max(0.0001, 1 - Math.pow(t, 2.05)), 0.52);
        return { r, y };
    };

    const domePts = [
        [0, L.crownInnerTopY],
        [L.rInnerX * 0.35, L.crownInnerTopY - 0.006 * S],
        [L.rInnerX * 0.72, L.crownInnerTopY - 0.026 * S],
        [L.rInnerX + 0.009 * S, L.cuffTopY + 0.018 * S],
        [L.rInnerX + 0.009 * S, L.cuffBotY + 0.014 * S],
        [L.rDomeX, L.cuffBotY + 0.014 * S]
    ];
    for (let i = 0; i <= 10; i++) {
        const pt = evalDomeOuterR(i / 10);
        domePts.push([i === 10 ? 0 : pt.r, i === 10 ? L.crownTopY : pt.y]);
    }
    const domeGeo = makeLatheProfile(domePts, 28, [1, 1, L.rzRatio]);
    const domeMesh = markNamedPart(makeMesh('beanie_crown_dome', domeGeo, matPrimary));
    animGroup.add(domeMesh);

    const linerPts = [
        [L.rInnerX, L.cuffBotY + 0.010 * S],
        [L.rInnerX + 0.011 * S, L.cuffBotY + 0.010 * S],
        [L.rInnerX + 0.011 * S, L.cuffTopY - 0.008 * S],
        [L.rInnerX, L.cuffTopY - 0.008 * S],
        [L.rInnerX, L.cuffBotY + 0.010 * S]
    ];
    animGroup.add(makeMesh('beanie_inner_liner', makeLatheProfile(linerPts, 24, [1, 1, L.rzRatio]), matFleece));

    const cuffPts = [
        [L.rDomeX - 0.006 * S, L.cuffBotY + 0.008 * S],
        [L.rDomeX - 0.006 * S, L.cuffTopY - 0.006 * S],
        [L.rDomeX + 0.004 * S, L.cuffTopY],
        [L.rCuffX - 0.005 * S, L.cuffTopY - 0.003 * S],
        [L.rCuffX, L.cuffTopY - 0.018 * S],
        [L.rCuffX + 0.002 * S, L.cuffMidY],
        [L.rCuffX - 0.003 * S, L.cuffBotY + 0.014 * S],
        [L.rDomeX + 0.006 * S, L.cuffBotY],
        [L.rDomeX - 0.006 * S, L.cuffBotY + 0.008 * S]
    ];
    const cuffMesh = markNamedPart(makeMesh('beanie_rolled_cuff', makeLatheProfile(cuffPts, 28, [1, 1, L.rzRatio]), matCuff));
    animGroup.add(cuffMesh);

    const s0 = evalDomeOuterR(0.18);
    const s1 = evalDomeOuterR(0.32);
    const s2 = evalDomeOuterR(0.46);
    const stripePts = [
        [s0.r - 0.006 * S, s0.y],
        [s0.r + 0.005 * S, s0.y + 0.003 * S],
        [s1.r + 0.006 * S, s1.y],
        [s2.r + 0.005 * S, s2.y - 0.003 * S],
        [s2.r - 0.006 * S, s2.y],
        [s0.r - 0.006 * S, s0.y]
    ];
    animGroup.add(markNamedPart(makeMesh('beanie_stripe_band', makeLatheProfile(stripePts, 28, [1, 1, L.rzRatio]), matStripe)));

    const crownCapPts = [
        [0, L.crownTopY - 0.010 * S],
        [0.032 * S, L.crownTopY - 0.008 * S],
        [0.030 * S, L.crownTopY + 0.006 * S],
        [0.016 * S, L.crownTopY + 0.012 * S],
        [0, L.crownTopY + 0.013 * S]
    ];
    animGroup.add(makeMesh('beanie_crown_cap', makeLatheProfile(crownCapPts, 16), matCuff));

    for (let i = 0; i < 8; i++) {
        const ang = (i * Math.PI) / 4;
        const ribPts = [];
        for (let k = 0; k <= 6; k++) {
            const u = 0.03 + (k / 6) * 0.90;
            const dPt = evalDomeOuterR(u);
            const rPush = dPt.r + 0.002 * S;
            ribPts.push([Math.sin(ang) * rPush, dPt.y, Math.cos(ang) * rPush * L.rzRatio]);
        }
        animGroup.add(makeMesh(`beanie_crown_rib_${i}`, makeTaperedTube(ribPts, [0.009 * S, 0.008 * S, 0.005 * S], 10, 6), matPrimary));
    }

    for (let i = 0; i < 8; i++) {
        if (i === 0) continue;
        const ang = ((i + 0.5) * Math.PI) / 4;
        const ribR = L.rCuffX - 0.002 * S;
        const ribPts = [
            [Math.sin(ang) * (ribR - 0.004 * S), L.cuffBotY + 0.010 * S, Math.cos(ang) * (ribR - 0.004 * S) * L.rzRatio],
            [Math.sin(ang) * (ribR + 0.004 * S), L.cuffMidY, Math.cos(ang) * (ribR + 0.004 * S) * L.rzRatio],
            [Math.sin(ang) * (ribR - 0.003 * S), L.cuffTopY - 0.008 * S, Math.cos(ang) * (ribR - 0.003 * S) * L.rzRatio]
        ];
        animGroup.add(makeMesh(`beanie_cuff_rib_${i}`, makeTaperedTube(ribPts, [0.007 * S, 0.009 * S, 0.007 * S], 8, 6), matCuff));
    }

    const patchAng = 0.39;
    const patchAnchor = makeGroup('beanie_patch_anchor');
    patchAnchor.position.set(
        Math.sin(patchAng) * (L.rCuffX - 0.002 * S),
        L.cuffMidY,
        Math.cos(patchAng) * (L.rCuffX - 0.002 * S) * L.rzRatio
    );
    patchAnchor.rotation.set(0, patchAng, 0);
    animGroup.add(patchAnchor);

    const patchMesh = markNamedPart(makeMesh('beanie_front_patch', makeRoundedBox(0.068 * S, 0.044 * S, 0.012 * S, 0.004 * S, 2, 2.4), matLeather));
    patchAnchor.add(patchMesh);
    mountSurfaceDecal('beanie_patch_decal', patchMesh, matPatchDecal, [0.058 * S, 0.036 * S], {
        face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: patchAnchor
    });
    for (const [idx, sx] of [-1, 1].entries()) {
        const riv = makeMesh(`beanie_patch_rivet_${idx === 0 ? 'l' : 'r'}`, new THREE.CylinderGeometry(0.004 * S, 0.004 * S, 0.006 * S, 8), matBrass);
        riv.rotation.x = Math.PI * 0.5;
        riv.position.set(sx * 0.025 * S, 0, 0.005 * S);
        patchAnchor.add(riv);
    }

    const pinAng = -0.56;
    const pinAnchor = makeGroup('beanie_pin_anchor');
    pinAnchor.position.set(
        Math.sin(pinAng) * (L.rCuffX - 0.001 * S),
        L.cuffMidY + 0.006 * S,
        Math.cos(pinAng) * (L.rCuffX - 0.001 * S) * L.rzRatio
    );
    pinAnchor.rotation.set(0, pinAng, -0.14 + (rand() - 0.5) * 0.06);
    animGroup.add(pinAnchor);

    const starPts = [];
    for (let i = 0; i < 10; i++) {
        const a = (i * Math.PI) / 5 - Math.PI * 0.5;
        const r = i % 2 === 0 ? 0.018 * S : 0.0085 * S;
        starPts.push([Math.cos(a) * r, Math.sin(a) * r]);
    }
    const pinMesh = markNamedPart(makeMesh('beanie_enamel_pin', makeBeveledExtrude(starPts, 0.008 * S, 0.002 * S, { axis: 'z', bevelSegments: 2 }), matBrass));
    pinMesh.position.set(0, 0, 0.002 * S);
    const pinGem = makeMesh('beanie_pin_gem', makeFaceted(new THREE.OctahedronGeometry(0.0075 * S, 0)), matEnamel, false);
    pinGem.scale.set(1, 1, 0.55);
    pinGem.position.set(0, 0, 0.009 * S);
    pinAnchor.add(pinMesh, pinGem);

    const backTabAnchor = makeGroup('beanie_back_tab_anchor');
    backTabAnchor.position.set(0, L.cuffMidY - 0.004 * S, -(L.rCuffX - 0.002 * S) * L.rzRatio);
    backTabAnchor.rotation.set(0, Math.PI, 0);
    animGroup.add(backTabAnchor);
    backTabAnchor.add(makeMesh('beanie_back_tab', makeRoundedBox(0.036 * S, 0.026 * S, 0.010 * S, 0.003 * S, 2, 2.3), matLeather));
    const backEyelet = makeMesh('beanie_back_eyelet', new THREE.TorusGeometry(0.006 * S, 0.0022 * S, 6, 12), matBrass);
    backEyelet.position.set(0, 0, 0.005 * S);
    backTabAnchor.add(backEyelet);

    if (hasPomPom) {
        const pomPivot = markNamedPart(mountPivotAtLocal('pom_pivot', animGroup, [0, L.crownTopY + 0.004 * S, 0], {
            role: 'pom_sway',
            kind: 'rigid_pivot',
            order: 'XYZ',
            axes: ['x', 'z'],
            limitsDeg: { x: [-28, 28], z: [-28, 28] },
            idleMotion: { swayAmpDeg: 6, swayHz: 1.4 }
        }));
        const pomHost = makeOffsetGroup(pomPivot, 'pom_offset', { rot: [foldAmount * 0.30, 0, foldAmount * 0.16], pos: [0, 0, 0] });
        const pomCollar = makeMesh('beanie_pom_collar', makeLatheProfile([[0, -0.006 * S], [0.022 * S, -0.006 * S], [0.018 * S, 0.014 * S], [0, 0.016 * S]], 12), matCuff);
        const pomCore = markNamedPart(makeMesh('beanie_pom_core', makeSmoothBlob(L.rPom, { wSeg: 14, hSeg: 10, amp: 0.14, freq: 3.4, seed: 42 }), matStripe));
        pomCore.position.set(0, L.rPom * 0.92, 0);
        pomHost.add(pomCollar, pomCore);
        for (let i = 0; i < 4; i++) {
            const a = (i * Math.PI) / 2 + 0.4;
            const tuft = makeMesh(`beanie_pom_tuft_${i}`, makeSmoothBlob(L.rPom * 0.56, { wSeg: 10, hSeg: 8, amp: 0.16, freq: 3.0, seed: 70 + i }), i % 2 === 0 ? matStripe : matPrimary);
            tuft.position.set(Math.cos(a) * L.rPom * 0.44, L.rPom * 0.94 + ((i % 2) * 0.008 - 0.004) * S, Math.sin(a) * L.rPom * 0.44);
            pomHost.add(tuft);
        }
        addCollider({
            name: 'col_beanie_pom', type: 'sphere', parentNode: pomPivot,
            center: [0, L.rPom * 0.92, 0], radius: L.rPom * 1.15, layer: 'equipment'
        });
    }

    if (hasEarflaps) {
        const flapPts = [
            [-L.earflapW * 0.5, 0.010 * S],
            [L.earflapW * 0.5, 0.010 * S],
            [L.earflapW * 0.42, -L.earflapLen * 0.65],
            [L.earflapW * 0.20, -L.earflapLen],
            [-L.earflapW * 0.20, -L.earflapLen],
            [-L.earflapW * 0.42, -L.earflapLen * 0.65]
        ];
        for (const [idx, sgn] of [1, -1].entries()) {
            const tag = idx === 0 ? 'l' : 'r';
            const flapPivot = markNamedPart(mountPivotAtLocal(`earflap_${tag}_pivot`, animGroup, [
                sgn * (L.rCuffX - 0.010 * S),
                L.cuffBotY + 0.018 * S,
                -0.012 * S
            ], {
                role: 'earflap_hinge',
                kind: 'rigid_pivot',
                order: 'XYZ',
                axes: ['z'],
                limitsDeg: { z: tag === 'l' ? [-5, 35] : [-35, 5] }
            }));
            const flapHost = makeOffsetGroup(flapPivot, `earflap_${tag}_offset`, {
                rot: [0, 0, sgn * foldAmount * 0.50],
                pos: [0, 0, 0]
            });
            const flapMesh = makeMesh(`beanie_earflap_${tag}`, makeBeveledExtrude(flapPts, 0.016 * S, 0.004 * S, { axis: 'x', bevelSegments: 2 }), matCuff);
            flapMesh.position.set(sgn * 0.004 * S, 0, 0);
            const flapLiner = makeMesh(`beanie_earflap_liner_${tag}`, makeRoundedBox(0.010 * S, L.earflapLen * 0.78, L.earflapW * 0.68, 0.003 * S, 2, 2.3), matFleece);
            flapLiner.position.set(-sgn * 0.005 * S, -L.earflapLen * 0.46, 0);
            const cordPts = [
                [sgn * 0.004 * S, -L.earflapLen + 0.008 * S, 0],
                [sgn * 0.008 * S, -L.earflapLen - L.cordLen * 0.5, 0.006 * S],
                [sgn * 0.004 * S, -L.earflapLen - L.cordLen, 0.004 * S]
            ];
            const cordMesh = makeMesh(`beanie_earflap_cord_${tag}`, makeTaperedTube(cordPts, [0.0065 * S, 0.0055 * S, 0.005 * S], 8, 6), matStripe);
            const tasselMesh = makeMesh(`beanie_earflap_tassel_${tag}`, makeSmoothBlob(0.016 * S, { wSeg: 10, hSeg: 8, amp: 0.14, freq: 3.0, seed: 90 + idx }), matPrimary);
            tasselMesh.position.set(sgn * 0.004 * S, -L.earflapLen - L.cordLen - 0.008 * S, 0.004 * S);
            flapHost.add(flapMesh, flapLiner, cordMesh, tasselMesh);
        }
    }

    addSocket('attach_root', animGroup, [0, 0, 0], [0, 0, 0], {
        provides: 'hat',
        hairOcclusion: 'flatten_crown'
    });
    addCollider({
        name: 'col_beanie_crown',
        type: 'box',
        parentNode: animGroup,
        center: [0, (L.cuffBotY + L.crownTopY) * 0.5, 0],
        halfExtents: [L.rCuffX + 0.010 * S, (L.crownTopY - L.cuffBotY) * 0.52, L.rCuffX * L.rzRatio + 0.010 * S],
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